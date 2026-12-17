import { useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  MapPin,
  RotateCcw,
  Star,
} from 'lucide-react';
import { getGoogleMapsSpotUrl } from '../data/baliSpots';
import type { BaliSpot, VisitedRecord } from '../types/bali';

interface VisitedSectionProps {
  spots: BaliSpot[];
  visited: Record<string, VisitedRecord>;
  onToggleVisited: (spotId: string) => void;
  onUpdateVisitedRecord: (spotId: string, patch: Partial<VisitedRecord>) => void;
}

export function VisitedSection({
  spots,
  visited,
  onToggleVisited,
  onUpdateVisitedRecord,
}: VisitedSectionProps) {
  const [viewFilter, setViewFilter] = useState<'visited' | 'remaining'>('visited');

  const visitedSpots = useMemo(
    () =>
      spots
        .filter((s) => Boolean(visited[s.id]))
        .sort((a, b) => {
          const da = visited[a.id]?.visitedAt || '';
          const db = visited[b.id]?.visitedAt || '';
          return db.localeCompare(da);
        }),
    [spots, visited],
  );

  const remainingSpots = useMemo(
    () => spots.filter((s) => !visited[s.id]),
    [spots, visited],
  );

  const regionsExplored = useMemo(() => {
    const set = new Set(visitedSpots.map((s) => s.region));
    return set.size;
  }, [visitedSpots]);

  const totalRegions = useMemo(() => {
    return new Set(spots.map((s) => s.region)).size;
  }, [spots]);

  const completionPct = spots.length > 0 ? Math.round((visitedSpots.length / spots.length) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#6EE7B7]">
            Island Travel Journal · Dates, Ratings &amp; Notes
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F5F2]">
            Visited Places Log
          </h1>
          <p className="mt-1.5 text-sm text-[#A8BEB4]">
            Keep a permanent travel journal of the Bali temples, cliffs, beaches, and highlands you have explored.
          </p>
        </div>

        {/* Segmented filter tabs */}
        <div className="inline-flex items-center p-1 bg-[#0D1C17] border border-[#1E372D] rounded-lg self-start md:self-auto">
          <button
            type="button"
            onClick={() => setViewFilter('visited')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewFilter === 'visited'
                ? 'bg-[#E5A93B] text-[#07110E]'
                : 'text-[#A8BEB4] hover:text-[#F3F5F2]'
            }`}
          >
            Visited ({visitedSpots.length})
          </button>
          <button
            type="button"
            onClick={() => setViewFilter('remaining')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewFilter === 'remaining'
                ? 'bg-[#E5A93B] text-[#07110E]'
                : 'text-[#A8BEB4] hover:text-[#F3F5F2]'
            }`}
          >
            Still to Visit ({remainingSpots.length})
          </button>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-[#8BA398]">Spots Completed</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {visitedSpots.length}{' '}
              <span className="text-base font-normal text-[#7F968B]">/ {spots.length}</span>
            </p>
          </div>
          <div className="sm:border-l sm:border-[#1E372D] sm:pl-6">
            <p className="text-xs text-[#8BA398]">Bali Regions Explored</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#F3F5F2] tabular-nums">
              {regionsExplored}{' '}
              <span className="text-base font-normal text-[#7F968B]">/ {totalRegions}</span>
            </p>
          </div>
          <div className="sm:border-l sm:border-[#1E372D] sm:pl-6">
            <div className="flex items-center justify-between text-xs text-[#8BA398]">
              <span>Island Progress</span>
              <span className="font-mono font-medium text-[#E5A93B] tabular-nums">
                {completionPct}%
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#13261F]">
              <div
                className="h-full bg-gradient-to-r from-[#10B981] to-[#E5A93B] transition-all duration-300 ease-settle"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Visited List */}
      {viewFilter === 'visited' ? (
        visitedSpots.length === 0 ? (
          <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#F3F5F2]">
              No places marked as visited yet
            </p>
            <p className="mt-2 text-sm text-[#A8BEB4] max-w-md mx-auto">
              Check off temples, beaches, and waterfalls as you explore Bali to record visit dates, ratings, and personal memories.
            </p>
            <button
              type="button"
              onClick={() => setViewFilter('remaining')}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
            >
              Browse Unvisited Spots
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visitedSpots.map((spot) => {
              const rec = visited[spot.id];
              const mapsUrl = getGoogleMapsSpotUrl(spot);

              return (
                <article
                  key={spot.id}
                  className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 sm:p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8BA398]">
                        <span className="text-[#E5A93B] font-medium">{spot.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{spot.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {Math.abs(spot.lat).toFixed(4)}°S, {spot.lng.toFixed(4)}°E
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-xl font-bold text-[#F3F5F2]">
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-[#E5A93B] transition-colors"
                          >
                            <span>{spot.name}</span>
                            <ExternalLink className="h-4 w-4 text-[#7F968B]" aria-hidden="true" />
                          </a>
                        </h2>
                      </div>

                      <p className="mt-1 text-xs text-[#7F968B]">{spot.indonesianName}</p>

                      {/* Visit Date & Rating Row */}
                      <div className="mt-4 flex flex-wrap items-center gap-5">
                        <label className="flex items-center gap-2 text-xs text-[#A8BEB4]">
                          <span>Visit date</span>
                          <input
                            type="date"
                            value={rec.visitedAt}
                            onChange={(e) =>
                              onUpdateVisitedRecord(spot.id, { visitedAt: e.target.value })
                            }
                            className="px-2.5 py-1.5 text-xs font-mono tabular-nums border border-[#244236] rounded-md bg-[#07110E] text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                          />
                        </label>

                        <div
                          className="flex items-center gap-1"
                          role="group"
                          aria-label={`Rating for ${spot.name}`}
                        >
                          <span className="mr-1.5 text-xs text-[#A8BEB4]">Rating</span>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() =>
                                onUpdateVisitedRecord(spot.id, {
                                  rating: rec.rating === star ? 0 : star,
                                })
                              }
                              aria-label={`Rate ${star} out of 5`}
                              className="p-1 rounded hover:bg-[#13261F] cursor-pointer"
                            >
                              <Star
                                className={`h-4 w-4 transition-colors ${
                                  star <= rec.rating
                                    ? 'fill-[#E5A93B] text-[#E5A93B]'
                                    : 'text-[#315044]'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Personal Notes */}
                      <div className="mt-4">
                        <label
                          htmlFor={`notes-${spot.id}`}
                          className="block text-xs font-medium text-[#A8BEB4]"
                        >
                          Personal field notes
                        </label>
                        <textarea
                          id={`notes-${spot.id}`}
                          rows={2}
                          value={rec.notes}
                          onChange={(e) =>
                            onUpdateVisitedRecord(spot.id, { notes: e.target.value })
                          }
                          placeholder="Record what stood out, favorite warung nearby, or advice for next time..."
                          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#637C71] focus:border-[#E5A93B] focus:outline-none resize-none"
                        />
                      </div>
                    </div>

                    {/* Right actions */}
                    <div className="flex lg:flex-col items-center lg:items-end gap-2 shrink-0">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Google Maps</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onToggleVisited(spot.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#A8BEB4] hover:text-[#FCA5A5] hover:bg-[#2A1215] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Unmark Visited</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        /* Unvisited Remaining List */
        <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] divide-y divide-[#1A3128]">
          {remainingSpots.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-semibold text-[#6EE7B7]">
                Every spot on your Bali list has been visited
              </p>
              <p className="mt-1 text-sm text-[#A8BEB4]">
                Add more custom Bali locations in the Explore tab to keep tracking.
              </p>
            </div>
          ) : (
            remainingSpots.map((spot) => {
              const mapsUrl = getGoogleMapsSpotUrl(spot);
              return (
                <div
                  key={spot.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#10231C] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#8BA398]">
                      <span className="text-[#E5A93B] font-medium">{spot.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{spot.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{spot.durationHours}h</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[#F3F5F2]">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#E5A93B] transition-colors"
                      >
                        <span>{spot.name}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#7F968B]" aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="mt-0.5 text-sm text-[#A8BEB4] truncate max-w-2xl">
                      {spot.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#D6E1DB] bg-[#13261F] border border-[#244236] hover:border-[#E5A93B]/60 hover:text-[#F3F5F2] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                      <span>Maps</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleVisited(spot.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#05120D] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mark Visited</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
