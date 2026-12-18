export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export function normalizeIndianWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits;
  }
  return digits;
}

export function buildWhatsAppUrl(rawPhone: string, prefillMessage?: string): string {
  const e164Digits = normalizeIndianWhatsAppDigits(rawPhone);
  const base = `https://wa.me/${e164Digits}`;
  const trimmed = prefillMessage?.trim();
  if (!trimmed) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export function buildGoogleMapsDirectionsUrl(
  address: string,
  coords?: GeoCoordinates | null
): string {
  if (coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) {
    return `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.trim())}`;
}
