import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppUrl,
  normalizeIndianWhatsAppDigits,
} from './contactLinks.ts';

test('normalizeIndianWhatsAppDigits converts 10-digit Indian mobile numbers cleanly', () => {
  assert.equal(normalizeIndianWhatsAppDigits('7776018484'), '917776018484');
  assert.equal(normalizeIndianWhatsAppDigits('+91 77760 18484'), '917776018484');
});

test('buildWhatsAppUrl encodes prefill message properly', () => {
  assert.equal(
    buildWhatsAppUrl('7776018484', 'Hello NS Institute, I want course details.'),
    'https://wa.me/917776018484?text=Hello%20NS%20Institute%2C%20I%20want%20course%20details.'
  );
  assert.equal(buildWhatsAppUrl('7776018484'), 'https://wa.me/917776018484');
});

test('buildGoogleMapsDirectionsUrl uses coordinates when available and falls back to address query', () => {
  assert.equal(
    buildGoogleMapsDirectionsUrl('Kolawadi, Pune', { lat: 18.56, lng: 74.01 }),
    'https://www.google.com/maps/search/?api=1&query=18.56,74.01'
  );
  assert.equal(
    buildGoogleMapsDirectionsUrl('Shreenath Complex, Kolawadi, Pune 412110'),
    'https://www.google.com/maps/search/?api=1&query=Shreenath%20Complex%2C%20Kolawadi%2C%20Pune%20412110'
  );
});
