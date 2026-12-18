import DOMPurify from 'dompurify';
import { formatLayerDisplayName, isValidHexColor, sanitizeSvgFilename } from './svgTransform';

export interface SvgLayerInfo {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  primaryColor: string;
}

export interface SvgTextInfo {
  index: number;
  content: string;
  layerLabel: string;
  fill: string;
}

export function sanitizeSvgMarkup(rawSvg: string): string {
  const cleaned = DOMPurify.sanitize(rawSvg, { USE_PROFILES: { svg: true } });
  const parser = new DOMParser();
  const doc = parser.parseFromString(cleaned, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) return '';

  if (!svgEl.getAttribute('xmlns')) {
    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }
  svgEl.setAttribute('width', '100%');
  svgEl.setAttribute('height', '100%');
  svgEl.style.maxWidth = '100%';
  svgEl.style.height = 'auto';

  const serializer = new XMLSerializer();
  return serializer.serializeToString(svgEl);
}

function getDirectGroupLayers(svgEl: SVGSVGElement): SVGGElement[] {
  return Array.from(svgEl.children).filter(
    (child): child is SVGGElement => child.tagName.toLowerCase() === 'g'
  );
}

function normalizeHex(val: string | null): string {
  if (!val) return '#0095DA';
  const trimmed = val.trim();
  if (isValidHexColor(trimmed)) {
    if (trimmed.length === 4) {
      return (
        '#' +
        trimmed[1] +
        trimmed[1] +
        trimmed[2] +
        trimmed[2] +
        trimmed[3] +
        trimmed[3]
      );
    }
    return trimmed;
  }
  return '#0095DA';
}

export function inspectSvgLayers(svgMarkup: string): {
  layers: SvgLayerInfo[];
  texts: SvgTextInfo[];
} {
  const sanitized = DOMPurify.sanitize(svgMarkup, { USE_PROFILES: { svg: true } });
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitized, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) return { layers: [], texts: [] };

  let groups = getDirectGroupLayers(svgEl);
  if (groups.length === 0) {
    groups = Array.from(svgEl.querySelectorAll('g')).slice(0, 12);
  }

  const layers: SvgLayerInfo[] = groups.map((g, index) => {
    const id = g.getAttribute('id') || `layer-${index + 1}`;
    const labelAttr = g.getAttribute('data-layer-name') || g.getAttribute('aria-label');
    const label = labelAttr || formatLayerDisplayName(id, index);
    const displayAttr = g.getAttribute('display');
    const visible = displayAttr !== 'none' && g.style.display !== 'none';

    const coloredChild = g.querySelector('[fill]:not([fill="none"]), [stroke]:not([stroke="none"])');
    const rawColor =
      g.getAttribute('fill') && g.getAttribute('fill') !== 'none'
        ? g.getAttribute('fill')
        : coloredChild?.getAttribute('fill') && coloredChild.getAttribute('fill') !== 'none'
          ? coloredChild.getAttribute('fill')
          : coloredChild?.getAttribute('stroke');

    return {
      index,
      id,
      label,
      visible,
      primaryColor: normalizeHex(rawColor ?? null),
    };
  });

  const textEls = Array.from(svgEl.querySelectorAll('text'));
  const texts: SvgTextInfo[] = textEls.map((el, index) => {
    const parentGroup = el.closest('g');
    const groupName =
      parentGroup?.getAttribute('data-layer-name') ||
      parentGroup?.getAttribute('id') ||
      'Canvas';
    return {
      index,
      content: el.textContent ?? '',
      layerLabel: formatLayerDisplayName(groupName, index),
      fill: normalizeHex(el.getAttribute('fill')),
    };
  });

  return { layers, texts };
}

function withSvgDoc(
  svgMarkup: string,
  mutator: (svgEl: SVGSVGElement, groups: SVGGElement[]) => void
): string {
  const sanitized = DOMPurify.sanitize(svgMarkup, { USE_PROFILES: { svg: true } });
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitized, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) return svgMarkup;

  let groups = getDirectGroupLayers(svgEl);
  if (groups.length === 0) {
    groups = Array.from(svgEl.querySelectorAll('g')).slice(0, 12);
  }

  mutator(svgEl, groups);
  const serializer = new XMLSerializer();
  return DOMPurify.sanitize(serializer.serializeToString(svgEl), {
    USE_PROFILES: { svg: true },
  });
}

export function toggleSvgLayerVisibility(svgMarkup: string, layerIndex: number): string {
  return withSvgDoc(svgMarkup, (_svg, groups) => {
    const target = groups[layerIndex];
    if (!target) return;
    const isHidden = target.getAttribute('display') === 'none' || target.style.display === 'none';
    if (isHidden) {
      target.removeAttribute('display');
      target.style.display = '';
    } else {
      target.setAttribute('display', 'none');
    }
  });
}

export function moveSvgLayer(
  svgMarkup: string,
  layerIndex: number,
  direction: 'up' | 'down'
): string {
  return withSvgDoc(svgMarkup, (_svg, groups) => {
    const swapIndex = direction === 'up' ? layerIndex - 1 : layerIndex + 1;
    if (layerIndex < 0 || swapIndex < 0 || swapIndex >= groups.length) return;
    const current = groups[layerIndex];
    const sibling = groups[swapIndex];
    const parent = current.parentNode;
    if (!parent || sibling.parentNode !== parent) return;

    if (direction === 'up') {
      parent.insertBefore(current, sibling);
    } else {
      parent.insertBefore(sibling, current);
    }
  });
}

export function updateSvgLayerColor(
  svgMarkup: string,
  layerIndex: number,
  hexColor: string
): string {
  if (!isValidHexColor(hexColor)) return svgMarkup;
  return withSvgDoc(svgMarkup, (_svg, groups) => {
    const target = groups[layerIndex];
    if (!target) return;
    const shapes = Array.from(
      target.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, line, text')
    );
    if (shapes.length === 0) {
      target.setAttribute('fill', hexColor);
      return;
    }
    for (const shape of shapes) {
      const fill = shape.getAttribute('fill');
      const stroke = shape.getAttribute('stroke');
      if (fill && fill !== 'none') {
        shape.setAttribute('fill', hexColor);
      }
      if (stroke && stroke !== 'none') {
        shape.setAttribute('stroke', hexColor);
      }
      if (!fill && !stroke) {
        shape.setAttribute('fill', hexColor);
      }
    }
  });
}

export function updateSvgTextContent(
  svgMarkup: string,
  textIndex: number,
  newContent: string
): string {
  return withSvgDoc(svgMarkup, (svgEl) => {
    const textEls = Array.from(svgEl.querySelectorAll('text'));
    const target = textEls[textIndex];
    if (!target) return;
    target.textContent = newContent;
  });
}

export function downloadSvgFile(svgMarkup: string, title: string): void {
  const sanitized = DOMPurify.sanitize(svgMarkup, { USE_PROFILES: { svg: true } });
  const blob = new Blob([sanitized], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = sanitizeSvgFilename(title);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
