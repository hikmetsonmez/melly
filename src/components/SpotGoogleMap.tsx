import { useCallback, useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  Map as MapIcon,
  MapPin,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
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

type MapViewType = 'roadmap' | 'satellite';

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

function buildEmbeddedGoogleMapsUrl(
  target: BaliSpot,
  mapType: MapViewType,
  lang: string,
): string {
  const layer = mapType === 'satellite' ? 'k' : 'm';
  const query = `${target.lat},${target.lng} (${target.name})`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&ll=${target.lat},${target.lng}&t=${layer}&z=15&hl=${encodeURIComponent(lang)}&output=embed`;
}

export function SpotGoogleMap({
  spot,
  nearbySpots,
  onOpenSpotDetail,
}: SpotGoogleMapProps) {
  const { lang, t } = useLanguage();
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(spot.id);
  const [focusedSpot, setFocusedSpot] = useState<BaliSpot>(spot);
  const [mapType, setMapType] = useState<MapViewType>('roadmap');
  const [isExpanded, setIsExpanded] = useState(false);
  const [mapLoadError, setMapLoadError] = useState(false);

  useEffect(() => {
    setSelectedMarkerId(spot.id);
    setFocusedSpot(spot);
    setMapLoadError(false);
    setIsExpanded(false);
  }, [spot]);

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  const handleCloseInfo = useCallback(() => {
    setSelectedMarkerId(null);
  }, []);

  const googleMapsUrl = getGoogleMapsSpotUrl(focusedSpot);
  const embedUrl = buildEmbeddedGoogleMapsUrl(focusedSpot, mapType, lang);
  const useJsSdk = Boolean(MAPS_API_KEY) && !mapLoadError;

  const renderMapViewport = (heightClass: string) =>
    useJsSdk ? (
      <div className={`w-full ${heightClass} bg-[#091511]`}>
        <APIProvider
          apiKey={MAPS_API_KEY}
          language={lang}
          region="ID"
          onError={() => setMapLoadError(true)}
        >
          <GoogleMap
            key={`${spot.id}-${focusedSpot.id}`}
            defaultCenter={{ lat: focusedSpot.lat, lng: focusedSpot.lng }}
            defaultZoom={15}
            mapId="DEMO_MAP_ID"
            mapTypeId={mapType === 'satellite' ? 'hybrid' : 'roadmap'}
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
      <div className={`relative w-full ${heightClass} bg-[#091511]`}>
        <iframe
          key={`${focusedSpot.id}-${mapType}-${lang}`}
          title={`${focusedSpot.name} — Google Maps`}
          src={embedUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
      </div>
    );

  const renderControlsBar = () => (
    <div className="px-4 sm:px-6 py-3 border-b border-[#1A3128] bg-[#091511] flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2 text-xs text-[#A8BEB4] min-w-0">
        <MapPin className="h-3.5 w-3.5 text-[#E5A93B] shrink-0" aria-hidden="true" />
        <span className="font-semibold text-[#F3F5F2] truncate">{focusedSpot.name}</span>
        <span className="hidden sm:inline text-[#6A8478]" aria-hidden="true">
          ·
        </span>
        <span className="hidden sm:inline text-[#8BA398] whitespace-nowrap">
          {t.spotDetail.pinnedLiveLabel}
        </span>
        {focusedSpot.id !== spot.id && (
          <button
            type="button"
            onClick={() => {
              setFocusedSpot(spot);
              setSelectedMarkerId(spot.id);
            }}
            className="ml-1 text-[11px] font-semibold text-[#E5A93B] hover:text-[#F5C45E] underline underline-offset-2 whitespace-nowrap cursor-pointer"
          >
            {t.spotDetail.focusOnMainSpot}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Map / Satellite Switch */}
        <div
          className="inline-flex p-0.5 rounded-lg bg-[#07110E] border border-[#1E372D]"
          role="group"
          aria-label="Map view type"
        >
          <button
            type="button"
            onClick={() => setMapType('roadmap')}
            aria-pressed={mapType === 'roadmap'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mapType === 'roadmap'
                ? 'bg-[#173027] text-[#E5A93B]'
                : 'text-[#8BA398] hover:text-[#F3F5F2]'
            }`}
          >
            <MapIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.spotDetail.mapViewRoad}</span>
          </button>
          <button
            type="button"
            onClick={() => setMapType('satellite')}
            aria-pressed={mapType === 'satellite'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mapType === 'satellite'
                ? 'bg-[#173027] text-[#E5A93B]'
                : 'text-[#8BA398] hover:text-[#F3F5F2]'
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.spotDetail.mapViewSatellite}</span>
          </button>
        </div>

        {/* Expand / Collapse Button */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#D6E1DB] bg-[#13261F] hover:bg-[#1C382E] border border-[#244236] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
        >
          {isExpanded ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
              <span>{t.spotDetail.collapseMap}</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
              <span>{t.spotDetail.expandMap}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <section
        aria-labelledby="spot-map-heading"
        className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] overflow-hidden"
      >
        {/* Header with Title + "View on Google Maps" right next to it */}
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

        {renderControlsBar()}
        {renderMapViewport('h-[380px] sm:h-[440px]')}

        {/* Nearby Pin Quick-Focus Strip */}
        {nearbySpots.length > 0 && (
          <div className="px-4 sm:px-6 py-3.5 border-t border-[#1A3128] bg-[#091511] flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                setFocusedSpot(spot);
                setSelectedMarkerId(spot.id);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focusedSpot.id === spot.id
                  ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                  : 'bg-[#0D1C17] text-[#D6E1DB] border-[#1E372D] hover:border-[#325949]'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{spot.name}</span>
            </button>

            {nearbySpots.slice(0, 5).map((entry) => {
              const isFocused = focusedSpot.id === entry.spot.id;
              return (
                <div
                  key={entry.spot.id}
                  className={`inline-flex items-center rounded-lg border transition-colors shrink-0 ${
                    isFocused
                      ? 'bg-[#10B981]/20 border-[#10B981]/60 text-[#6EE7B7]'
                      : 'bg-[#0D1C17] border-[#1E372D] text-[#A8BEB4] hover:border-[#325949]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setFocusedSpot(entry.spot);
                      setSelectedMarkerId(entry.spot.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    <span>{entry.spot.name}</span>
                    <span className="font-mono text-[11px] opacity-80 tabular-nums">
                      {entry.distanceKm.toFixed(1)} km
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSpotDetail(entry.spot.id)}
                    aria-label={`${entry.spot.name} — ${t.spotDetail.openSpotPage}`}
                    className="px-2 py-1.5 border-l border-[#1E372D] hover:text-[#E5A93B] transition-colors cursor-pointer"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Fullscreen Expanded Map Overlay */}
      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${spot.name} — Google Maps`}
          className="fixed inset-0 z-50 bg-[#050C09]/92 backdrop-blur-sm p-3 sm:p-6 flex flex-col"
        >
          <div className="flex-1 flex flex-col rounded-2xl border border-[#244236] bg-[#0D1C17] overflow-hidden shadow-2xl">
            <div className="px-4 sm:px-6 py-3.5 border-b border-[#1A3128] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-[#E5A93B] truncate">
                  {t.spotDetail.mapKicker} · {formatCoords(focusedSpot.lat, focusedSpot.lng, lang)}
                </p>
                <p className="font-display text-base sm:text-lg font-bold text-[#F3F5F2] truncate">
                  {focusedSpot.name}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.spotDetail.viewOnGoogleMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-label={t.spotDetail.collapseMap}
                  className="p-2 rounded-lg bg-[#13261F] hover:bg-[#1E3B30] text-[#D6E1DB] border border-[#244236] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {renderControlsBar()}
            <div className="flex-1 min-h-0">{renderMapViewport('h-full')}</div>
          </div>
        </div>
      )}
    </>
  );
}
