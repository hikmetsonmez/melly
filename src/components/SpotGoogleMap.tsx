import { useCallback, useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Compass, ExternalLink, MapPin } from 'lucide-react';
import { getGoogleMapsSpotUrl } from '../data/baliSpots';
import type { NearbySpotEntry } from '../data/baliSpotDetails';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCoords, getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliSpot } from '../types/bali';

interface SpotGoogleMapProps {
  spot: BaliSpot;
  nearbySpots: NearbySpotEntry[];
  onOpenSpotDetail: (spotId: string) => void;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';

interface PrimaryMarkerProps {
  spot: BaliSpot;
  isOpen: boolean;
  onSelect: () => void;
  onClose: () => void;
}

function PrimarySpotMarker({ spot, isOpen, onSelect, onClose }: PrimaryMarkerProps) {
  const { lang } = useLanguage();
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: spot.lat, lng: spot.lng }}
        title={spot.name}
        onClick={onSelect}
        zIndex={20}
      >
        <Pin
          background="#E5A93B"
          borderColor="#07110E"
          glyphColor="#07110E"
          scale={1.2}
        />
      </AdvancedMarker>
      {isOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={onClose}>
          <div className="max-w-[230px] text-[#0B1914] p-0.5">
            <p className="text-[11px] font-semibold text-[#92620F]">
              {getRegionLabel(spot.region, lang)} · {getCategoryLabel(spot.category, lang)}
            </p>
            <p className="mt-0.5 text-sm font-bold leading-snug">{spot.name}</p>
            <p className="mt-1 text-xs text-[#334B41]">{spot.indonesianName}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface NearbyMarkerProps {
  entry: NearbySpotEntry;
  isOpen: boolean;
  onSelect: () => void;
  onClose: () => void;
  onOpenSpotDetail: (spotId: string) => void;
}

function NearbySpotMarker({
  entry,
  isOpen,
  onSelect,
  onClose,
  onOpenSpotDetail,
}: NearbyMarkerProps) {
  const { lang, t } = useLanguage();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const { spot, distanceKm } = entry;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: spot.lat, lng: spot.lng }}
        title={`${spot.name} (${distanceKm.toFixed(1)} km)`}
        onClick={onSelect}
        zIndex={10}
      >
        <Pin
          background="#10B981"
          borderColor="#062118"
          glyphColor="#05120D"
          scale={0.92}
        />
      </AdvancedMarker>
      {isOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={onClose}>
          <div className="max-w-[230px] text-[#0B1914] p-0.5">
            <p className="text-[11px] font-semibold text-[#0F766E]">
              {distanceKm.toFixed(1)} km · {getCategoryLabel(spot.category, lang)}
            </p>
            <p className="mt-0.5 text-sm font-bold leading-snug">{spot.name}</p>
            <button
              type="button"
              onClick={() => onOpenSpotDetail(spot.id)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0B5D47] underline cursor-pointer"
            >
              <span>{t.spotDetail.openSpotPage}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function SpotGoogleMap({
  spot,
  nearbySpots,
  onOpenSpotDetail,
}: SpotGoogleMapProps) {
  const { lang, t } = useLanguage();
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(spot.id);
  const [mapLoadError, setMapLoadError] = useState(false);

  useEffect(() => {
    setSelectedMarkerId(spot.id);
    setMapLoadError(false);
  }, [spot.id]);

  const handleCloseInfo = useCallback(() => {
    setSelectedMarkerId(null);
  }, []);

  const googleMapsUrl = getGoogleMapsSpotUrl(spot);

  return (
    <section
      aria-labelledby="spot-map-heading"
      className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] overflow-hidden"
    >
      <div className="p-5 sm:p-6 border-b border-[#1A3128] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#E5A93B]">
            {t.spotDetail.mapKicker} · {formatCoords(spot.lat, spot.lng, lang)}
          </p>
          <h2
            id="spot-map-heading"
            className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]"
          >
            {t.spotDetail.mapHeading}
          </h2>
          <p className="mt-1 text-xs text-[#9BB2A7]">{t.spotDetail.mapSubtitle}</p>
        </div>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>{t.spotDetail.viewOnGoogleMaps}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {MAPS_API_KEY && !mapLoadError ? (
        <div className="w-full h-[380px] sm:h-[420px] bg-[#091511]">
          <APIProvider
            apiKey={MAPS_API_KEY}
            language={lang}
            region="ID"
            onError={() => setMapLoadError(true)}
          >
            <GoogleMap
              key={spot.id}
              defaultCenter={{ lat: spot.lat, lng: spot.lng }}
              defaultZoom={14}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              disableDefaultUI={false}
              streetViewControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <PrimarySpotMarker
                spot={spot}
                isOpen={selectedMarkerId === spot.id}
                onSelect={() => setSelectedMarkerId(spot.id)}
                onClose={handleCloseInfo}
              />
              {nearbySpots.map((entry) => (
                <NearbySpotMarker
                  key={entry.spot.id}
                  entry={entry}
                  isOpen={selectedMarkerId === entry.spot.id}
                  onSelect={() => setSelectedMarkerId(entry.spot.id)}
                  onClose={handleCloseInfo}
                  onOpenSpotDetail={onOpenSpotDetail}
                />
              ))}
            </GoogleMap>
          </APIProvider>
        </div>
      ) : (
        <div className="h-[320px] bg-[#091511] flex flex-col items-center justify-center p-6 text-center">
          <Compass className="h-9 w-9 text-[#E5A93B]" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-bold text-[#F3F5F2]">{spot.name}</p>
          <p className="mt-1 font-mono text-xs text-[#8BA398] tabular-nums">
            {spot.lat.toFixed(5)}, {spot.lng.toFixed(5)} · {spot.indonesianName}
          </p>
          <p className="mt-2 max-w-md text-xs text-[#9BB2A7]">{t.spotDetail.mapFallbackText}</p>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.spotDetail.viewOnGoogleMaps}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
