import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatLayerDisplayName,
  hasSvgRootTag,
  isValidHexColor,
  sanitizeSvgFilename,
} from './svgTransform';

test('svgTransform validates hex colors and filenames', () => {
  assert.equal(isValidHexColor('#145343'), true);
  assert.equal(isValidHexColor('#fff'), true);
  assert.equal(isValidHexColor('rgb(0,0,0)'), false);

  assert.equal(sanitizeSvgFilename('NS Institute Crest!'), 'ns-institute-crest.svg');
  assert.equal(sanitizeSvgFilename('   '), 'ns-institute-graphic.svg');
});

test('formatLayerDisplayName formats camelCase and snake_case IDs cleanly', () => {
  assert.equal(formatLayerDisplayName('background_shield', 0), 'Background shield');
  assert.equal(formatLayerDisplayName('laurelLeaves', 1), 'Laurel Leaves');
  assert.equal(formatLayerDisplayName(null, 2), 'Layer 3');
});

test('hasSvgRootTag checks for balanced root svg element', () => {
  assert.equal(hasSvgRootTag('<svg viewBox="0 0 100 100"><g></g></svg>'), true);
  assert.equal(hasSvgRootTag('<div>not svg</div>'), false);
});
