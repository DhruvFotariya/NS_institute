export function isValidHexColor(color: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color.trim());
}

export function sanitizeSvgFilename(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${base || 'ns-institute-graphic'}.svg`;
}

export function formatLayerDisplayName(rawId: string | null, index: number): string {
  if (!rawId || !rawId.trim()) {
    return `Layer ${index + 1}`;
  }
  const cleaned = rawId
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim();
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function hasSvgRootTag(markup: string): boolean {
  const trimmed = markup.trim();
  return /<svg[\s>]/i.test(trimmed) && /<\/svg>/i.test(trimmed);
}
