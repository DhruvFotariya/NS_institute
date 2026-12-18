import { useCallback, useEffect, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { buildGoogleMapsDirectionsUrl, type GeoCoordinates } from '../utils/contactLinks';

interface CampusGeocodeResponse {
  status: 'ok' | 'unavailable' | 'quota_exceeded';
  lat?: number;
  lng?: number;
  formattedAddress?: string;
  placeId?: string | null;
  error?: { status?: string };
}

function InteractiveMapCanvas({
  coords,
  formattedAddress,
  directionsUrl,
}: {
  coords: GeoCoordinates;
  formattedAddress: string;
  directionsUrl: string;
}) {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [status]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="h-[360px] w-full bg-[#EAF2F8] flex flex-col items-center justify-center text-center p-6 space-y-3">
        <MapPin className="w-8 h-8 text-[#0277B5]" aria-hidden="true" />
        <div className="space-y-1 max-w-md">
          <p className="text-sm font-semibold text-[#0F2438]">{INSTITUTE_INFO.titleCaseName}</p>
          <p className="text-xs text-[#425669] leading-relaxed">{formattedAddress}</p>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90]"
        >
          <Navigation className="w-3.5 h-3.5" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[360px] w-full bg-[#EAF2F8]">
      <GoogleMapView
        defaultCenter={coords}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        <AdvancedMarker
          ref={markerRef}
          position={coords}
          title={INSTITUTE_INFO.titleCaseName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#0277B5" borderColor="#015D90" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} maxWidth={260} onCloseClick={handleCloseInfo}>
            <div className="p-1 space-y-1.5 text-left">
              <p className="text-xs font-bold text-[#0F2438]">{INSTITUTE_INFO.titleCaseName}</p>
              <p className="text-[11px] text-[#425669] leading-snug">{formattedAddress}</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0277B5] hover:underline"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMapView>
    </div>
  );
}

export function CampusMap() {
  const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
  const [coords, setCoords] = useState<GeoCoordinates | null>(null);
  const [resolvedAddress, setResolvedAddress] = useState<string>(INSTITUTE_INFO.fullAddress);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    async function loadCampusCoords() {
      if (!mapsApiKey) {
        if (active) setLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/campus-location');
        const payload = (await res.json()) as CampusGeocodeResponse;

        if (
          res.status === 429 ||
          payload.status === 'quota_exceeded' ||
          payload.error?.status === 'RESOURCE_EXHAUSTED'
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          if (active) setLoading(false);
          return;
        }

        if (
          active &&
          payload.status === 'ok' &&
          typeof payload.lat === 'number' &&
          typeof payload.lng === 'number'
        ) {
          setCoords({ lat: payload.lat, lng: payload.lng });
          if (payload.formattedAddress) {
            setResolvedAddress(payload.formattedAddress);
          }
        }
      } catch {
        // Fallback card handles network absence cleanly
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadCampusCoords();
    return () => {
      active = false;
    };
  }, [mapsApiKey]);

  const directionsUrl = buildGoogleMapsDirectionsUrl(INSTITUTE_INFO.fullAddress, coords);

  return (
    <section
      aria-label="Campus Location Map"
      className="bg-white border border-[#D8E4EE] rounded-xl overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-[#D8E4EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
            Kolawadi, Pune Campus Map
          </p>
          <h2 className="font-display text-xl font-semibold text-[#0F2438]">
            Find Us at Shreenath Complex, Kolawadi
          </h2>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Navigation className="w-3.5 h-3.5" />
          Open in Google Maps
        </a>
      </div>

      {mapsApiKey && coords ? (
        <APIProvider
          apiKey={mapsApiKey}
          libraries={['marker']}
          language="en"
          region="IN"
        >
          <InteractiveMapCanvas
            coords={coords}
            formattedAddress={resolvedAddress}
            directionsUrl={directionsUrl}
          />
        </APIProvider>
      ) : (
        <div className="h-[320px] w-full bg-[#F0F6FA] flex flex-col items-center justify-center text-center p-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-white border border-[#D8E4EE] flex items-center justify-center text-[#0277B5]">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1 max-w-lg">
            <p className="text-sm font-semibold text-[#0F2438]">
              {loading ? 'Locating Kolawadi, Pune Campus...' : INSTITUTE_INFO.titleCaseName}
            </p>
            <p className="text-xs sm:text-sm text-[#425669] leading-relaxed">
              {INSTITUTE_INFO.addressLine1}, {INSTITUTE_INFO.addressLine2}
            </p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#0277B5] border border-[#C6D7E6] bg-white rounded-lg hover:bg-[#EAF6FC]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Campus Directions on Google Maps
          </a>
        </div>
      )}

      <div className="px-6 py-3 bg-[#F7FAFD] border-t border-[#D8E4EE] flex flex-wrap items-center justify-between gap-2 text-xs text-[#425669]">
        <span>Landmark: Kesnand–Kolawadi Road · Kakashree Park, Pune – 412110</span>
        <span className="font-mono text-[#0277B5]">{INSTITUTE_INFO.hours}</span>
      </div>
    </section>
  );
}
