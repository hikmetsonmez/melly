import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bookmark,
  Check,
  Clock,
  GripVertical,
  MapPin,
  Navigation,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  getGoogleMapsDayRouteUrl,
  getGoogleMapsSpotUrl,
} from '../data/baliSpots';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type {
  BaliSpot,
  ItineraryDay,
  ItineraryStop,
  VisitedRecord,
} from '../types/bali';
import { SpotThumb } from './SpotMedia';

interface ItineraryPlannerProps {
  spots: BaliSpot[];
  savedSpotIds: string[];
  visited: Record<string, VisitedRecord>;
  days: ItineraryDay[];
  onChangeDays: (days: ItineraryDay[]) => void;
  onToggleSaved: (spotId: string) => void;
  onToggleVisited: (spotId: string) => void;
  onOpenSpotDetail: (spotId: string) => void;
}

type DragPayload =
  | { source: 'pool'; spotId: string }
  | { source: 'day'; fromDayId: string; instanceId: string; spotId: string };

export function ItineraryPlanner({
  spots,
  savedSpotIds,
  visited,
  days,
  onChangeDays,
  onToggleSaved,
  onToggleVisited,
  onOpenSpotDetail,
}: ItineraryPlannerProps) {
  const { lang, t } = useLanguage();
  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [dropTarget, setDropTarget] = useState<{ dayId: string; index: number } | null>(null);
  const [poolFilter, setPoolFilter] = useState<'saved' | 'all'>('saved');

  const spotById = useMemo(() => {
    const map = new Map<string, BaliSpot>();
    for (const s of spots) {
      map.set(s.id, s);
    }
    return map;
  }, [spots]);

  const scheduledCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const day of days) {
      for (const stop of day.stops) {
        counts[stop.spotId] = (counts[stop.spotId] || 0) + 1;
      }
    }
    return counts;
  }, [days]);

  const poolSpots = useMemo(() => {
    if (poolFilter === 'all') return spots;
    return spots.filter((s) => savedSpotIds.includes(s.id));
  }, [spots, savedSpotIds, poolFilter]);

  const createStop = (spotId: string, existingCount: number): ItineraryStop => {
    const defaultHours = [8, 11, 14, 17, 19];
    const hour = defaultHours[existingCount % defaultHours.length];
    return {
      instanceId: `stop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      spotId,
      timeSlot: `${String(hour).padStart(2, '0')}:30`,
      note: '',
    };
  };

  const handleAddDay = () => {
    const nextNum = days.length + 1;
    const newDay: ItineraryDay = {
      id: `day-${Date.now()}`,
      title: t.itinerary.newDayTitle(nextNum),
      date: '',
      stops: [],
    };
    onChangeDays([...days, newDay]);
  };

  const handleDeleteDay = (dayId: string) => {
    onChangeDays(days.filter((d) => d.id !== dayId));
  };

  const handleUpdateDay = (dayId: string, patch: Partial<Pick<ItineraryDay, 'title' | 'date'>>) => {
    onChangeDays(days.map((d) => (d.id === dayId ? { ...d, ...patch } : d)));
  };

  const handleUpdateStop = (
    dayId: string,
    instanceId: string,
    patch: Partial<Pick<ItineraryStop, 'timeSlot' | 'note'>>,
  ) => {
    onChangeDays(
      days.map((d) =>
        d.id === dayId
          ? {
              ...d,
              stops: d.stops.map((st) =>
                st.instanceId === instanceId ? { ...st, ...patch } : st,
              ),
            }
          : d,
      ),
    );
  };

  const handleRemoveStop = (dayId: string, instanceId: string) => {
    onChangeDays(
      days.map((d) =>
        d.id === dayId
          ? { ...d, stops: d.stops.filter((st) => st.instanceId !== instanceId) }
          : d,
      ),
    );
  };

  const handleMoveStopWithinDay = (dayId: string, index: number, delta: -1 | 1) => {
    const targetIdx = index + delta;
    onChangeDays(
      days.map((d) => {
        if (d.id !== dayId) return d;
        if (targetIdx < 0 || targetIdx >= d.stops.length) return d;
        const copy = [...d.stops];
        const [moved] = copy.splice(index, 1);
        copy.splice(targetIdx, 0, moved);
        return { ...d, stops: copy };
      }),
    );
  };

  const handleQuickAddFromPool = (dayId: string, spotId: string) => {
    onChangeDays(
      days.map((d) =>
        d.id === dayId
          ? { ...d, stops: [...d.stops, createStop(spotId, d.stops.length)] }
          : d,
      ),
    );
  };

  const handleDragStartPool = (e: React.DragEvent, spotId: string) => {
    const payload: DragPayload = { source: 'pool', spotId };
    setDragPayload(payload);
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
  };

  const handleDragStartStop = (
    e: React.DragEvent,
    fromDayId: string,
    stop: ItineraryStop,
  ) => {
    const payload: DragPayload = {
      source: 'day',
      fromDayId,
      instanceId: stop.instanceId,
      spotId: stop.spotId,
    };
    setDragPayload(payload);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
  };

  const handleDragOverSlot = (e: React.DragEvent, dayId: string, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = dragPayload?.source === 'day' ? 'move' : 'copy';
    if (dropTarget?.dayId !== dayId || dropTarget?.index !== index) {
      setDropTarget({ dayId, index });
    }
  };

  const handleDropOnDay = (e: React.DragEvent, targetDayId: string, insertIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    let payload = dragPayload;
    if (!payload) {
      try {
        const raw = e.dataTransfer.getData('application/json');
        if (raw) payload = JSON.parse(raw) as DragPayload;
      } catch {
        payload = null;
      }
    }

    setDragPayload(null);
    setDropTarget(null);

    if (!payload) return;

    if (payload.source === 'pool') {
      const nextDays = days.map((d) => {
        if (d.id !== targetDayId) return d;
        const nextStops = [...d.stops];
        const clampedIndex = Math.max(0, Math.min(insertIndex, nextStops.length));
        nextStops.splice(clampedIndex, 0, createStop(payload.spotId, nextStops.length));
        return { ...d, stops: nextStops };
      });
      onChangeDays(nextDays);
      return;
    }

    const sourceDay = days.find((d) => d.id === payload.fromDayId);
    if (!sourceDay) return;
    const oldIndex = sourceDay.stops.findIndex((s) => s.instanceId === payload.instanceId);
    if (oldIndex === -1) return;
    const movingStop = sourceDay.stops[oldIndex];

    const nextDays = days.map((d) => {
      if (d.id === payload.fromDayId && d.id === targetDayId) {
        const copy = [...d.stops];
        copy.splice(oldIndex, 1);
        const adjustedIndex = oldIndex < insertIndex ? insertIndex - 1 : insertIndex;
        const clamped = Math.max(0, Math.min(adjustedIndex, copy.length));
        copy.splice(clamped, 0, movingStop);
        return { ...d, stops: copy };
      }
      if (d.id === payload.fromDayId) {
        return {
          ...d,
          stops: d.stops.filter((s) => s.instanceId !== payload.instanceId),
        };
      }
      if (d.id === targetDayId) {
        const copy = [...d.stops];
        const clamped = Math.max(0, Math.min(insertIndex, copy.length));
        copy.splice(clamped, 0, movingStop);
        return { ...d, stops: copy };
      }
      return d;
    });

    onChangeDays(nextDays);
  };

  const handleDragEnd = () => {
    setDragPayload(null);
    setDropTarget(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#E5A93B]">{t.itinerary.kicker}</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F5F2]">
            {t.itinerary.heading}
          </h1>
          <p className="mt-1.5 text-sm text-[#A8BEB4]">{t.itinerary.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleAddDay}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{t.itinerary.addDayBtn}</span>
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#F3F5F2]">
                {t.itinerary.poolTitle}
              </h2>
              <p className="text-xs text-[#8BA398]">{t.itinerary.poolSubtitle}</p>
            </div>
            <div className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-md shrink-0">
              <button
                type="button"
                onClick={() => setPoolFilter('saved')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  poolFilter === 'saved'
                    ? 'bg-[#E5A93B] text-[#07110E] font-semibold'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                {t.itinerary.poolSaved} ({savedSpotIds.length})
              </button>
              <button
                type="button"
                onClick={() => setPoolFilter('all')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  poolFilter === 'all'
                    ? 'bg-[#E5A93B] text-[#07110E] font-semibold'
                    : 'text-[#8BA398] hover:text-[#F3F5F2]'
                }`}
              >
                {t.itinerary.poolAll} ({spots.length})
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
            {poolSpots.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm font-medium text-[#F3F5F2]">{t.itinerary.noSavedTitle}</p>
                <p className="mt-1 text-xs text-[#8BA398]">{t.itinerary.noSavedSubtitle}</p>
                <button
                  type="button"
                  onClick={() => setPoolFilter('all')}
                  className="mt-3 px-3 py-1.5 text-xs font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-md cursor-pointer"
                >
                  {t.itinerary.showAllSpotsBtn}
                </button>
              </div>
            ) : (
              poolSpots.map((spot) => {
                const count = scheduledCounts[spot.id] || 0;
                const isSaved = savedSpotIds.includes(spot.id);

                return (
                  <div
                    key={spot.id}
                    draggable
                    onDragStart={(e) => handleDragStartPool(e, spot.id)}
                    onDragEnd={handleDragEnd}
                    className="group rounded-xl border border-[#1E372D] bg-[#0A1712] hover:bg-[#11241D] hover:border-[#E5A93B]/60 p-3.5 transition-colors cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex items-start gap-2.5">
                      <GripVertical
                        className="mt-1 h-4 w-4 shrink-0 text-[#637C71] group-hover:text-[#E5A93B]"
                        aria-hidden="true"
                      />
                      <SpotThumb spot={spot} className="h-11 w-14 rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenSpotDetail(spot.id)}
                            className="text-left text-sm font-semibold text-[#F3F5F2] hover:text-[#E5A93B] leading-snug truncate transition-colors cursor-pointer"
                          >
                            {spot.name}
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleSaved(spot.id)}
                            aria-label={isSaved ? t.common.saved : t.common.save}
                            className="p-0.5 text-[#7F968B] hover:text-[#E5A93B] shrink-0 cursor-pointer"
                          >
                            <Bookmark
                              className={`h-3.5 w-3.5 ${
                                isSaved ? 'fill-[#E5A93B] text-[#E5A93B]' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#8BA398]">
                          <span>{getRegionLabel(spot.region, lang)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {spot.durationHours} {t.common.hoursShort}
                          </span>
                          {count > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#6EE7B7] tabular-nums">
                                {t.itinerary.plannedTimes(count)}
                              </span>
                            </>
                          )}
                        </div>

                        {days.length > 0 && (
                          <div className="mt-2.5 flex items-center gap-1.5">
                            <select
                              aria-label={`${spot.name} — ${t.itinerary.addToDayPlaceholder}`}
                              defaultValue=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  handleQuickAddFromPool(e.target.value, spot.id);
                                  e.target.value = '';
                                }
                              }}
                              className="w-full px-2 py-1 text-[11px] bg-[#13261F] border border-[#244236] rounded-md text-[#D6E1DB] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
                            >
                              <option value="" disabled>
                                {t.itinerary.addToDayPlaceholder}
                              </option>
                              {days.map((d, idx) => (
                                <option key={d.id} value={d.id}>
                                  {t.itinerary.dayTitlePrefix(idx + 1)}: {d.title}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Canvas */}
        <div className="lg:col-span-8 space-y-6">
          {days.length === 0 ? (
            <div className="rounded-2xl border border-[#1E372D] bg-[#0D1C17] p-12 text-center">
              <p className="font-display text-xl font-semibold text-[#F3F5F2]">
                {t.itinerary.emptyDaysTitle}
              </p>
              <p className="mt-2 text-sm text-[#A8BEB4]">{t.itinerary.emptyDaysSubtitle}</p>
              <button
                type="button"
                onClick={handleAddDay}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.itinerary.createDay1Btn}</span>
              </button>
            </div>
          ) : (
            days.map((day, dayIdx) => {
              const resolvedSpots = day.stops
                .map((st) => spotById.get(st.spotId))
                .filter((s): s is BaliSpot => Boolean(s));

              const totalHours = resolvedSpots.reduce((sum, s) => sum + s.durationHours, 0);
              const dayRouteUrl = getGoogleMapsDayRouteUrl(resolvedSpots);
              const isDropTargetDay = dropTarget?.dayId === day.id;

              return (
                <section
                  key={day.id}
                  onDragOver={(e) => handleDragOverSlot(e, day.id, day.stops.length)}
                  onDrop={(e) =>
                    handleDropOnDay(
                      e,
                      day.id,
                      dropTarget?.dayId === day.id ? dropTarget.index : day.stops.length,
                    )
                  }
                  className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                    isDropTargetDay
                      ? 'border-[#E5A93B] bg-[#12261F]'
                      : 'border-[#1E372D] bg-[#0D1C17]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1A3128]">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#8BA398]">
                        <span className="font-mono font-medium text-[#E5A93B] tabular-nums">
                          {t.itinerary.dayTitlePrefix(dayIdx + 1)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {t.itinerary.stopsCount(day.stops.length)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          ~{totalHours} {t.common.hoursExplore}
                        </span>
                      </div>
                      <input
                        type="text"
                        value={day.title}
                        onChange={(e) => handleUpdateDay(day.id, { title: e.target.value })}
                        aria-label={t.itinerary.dayTitlePrefix(dayIdx + 1)}
                        className="mt-1 w-full font-display text-xl font-bold text-[#F3F5F2] bg-transparent border-b border-transparent hover:border-[#244236] focus:border-[#E5A93B] focus:outline-none pb-0.5"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <input
                        type="date"
                        value={day.date}
                        onChange={(e) => handleUpdateDay(day.id, { date: e.target.value })}
                        aria-label={`${t.itinerary.dayTitlePrefix(dayIdx + 1)} date`}
                        className="px-2.5 py-1.5 text-xs font-mono tabular-nums border border-[#244236] rounded-lg bg-[#07110E] text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                      />

                      {resolvedSpots.length > 0 && (
                        <a
                          href={dayRouteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#E5A93B] bg-[#13261F] border border-[#28473A] hover:border-[#E5A93B]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.itinerary.routeOnMaps}</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteDay(day.id)}
                        aria-label={t.itinerary.deleteDayAria(dayIdx + 1)}
                        className="p-2 text-[#7F968B] hover:text-[#FCA5A5] hover:bg-[#2A1215] rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {day.stops.length === 0 ? (
                      <div
                        className={`rounded-xl border border-dashed p-8 text-center transition-colors ${
                          isDropTargetDay
                            ? 'border-[#E5A93B] bg-[#E5A93B]/10 text-[#F2BC57]'
                            : 'border-[#244236] bg-[#0A1712] text-[#8BA398]'
                        }`}
                      >
                        <p className="text-sm font-medium">
                          {isDropTargetDay ? t.itinerary.dropHereActive : t.itinerary.dropHereIdle}
                        </p>
                      </div>
                    ) : (
                      day.stops.map((stop, stopIdx) => {
                        const spot = spotById.get(stop.spotId);
                        if (!spot) return null;

                        const isVisited = Boolean(visited[spot.id]);
                        const mapsUrl = getGoogleMapsSpotUrl(spot);
                        const showInsertBefore =
                          dropTarget?.dayId === day.id && dropTarget.index === stopIdx;

                        return (
                          <div key={stop.instanceId}>
                            {showInsertBefore && (
                              <div className="h-1 rounded-full bg-[#E5A93B] my-1.5" />
                            )}

                            <div
                              draggable
                              onDragStart={(e) => handleDragStartStop(e, day.id, stop)}
                              onDragOver={(e) => handleDragOverSlot(e, day.id, stopIdx)}
                              onDrop={(e) => handleDropOnDay(e, day.id, stopIdx)}
                              onDragEnd={handleDragEnd}
                              className="group rounded-xl border border-[#1E372D] bg-[#0A1712] hover:bg-[#10221B] hover:border-[#2B4F41] p-4 transition-colors cursor-grab active:cursor-grabbing"
                            >
                              <div className="flex items-start gap-3">
                                <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                                  <GripVertical
                                    className="h-4 w-4 text-[#637C71] group-hover:text-[#E5A93B]"
                                    aria-hidden="true"
                                  />
                                  <span className="font-mono text-[11px] text-[#7F968B] tabular-nums">
                                    {String(stopIdx + 1).padStart(2, '0')}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onOpenSpotDetail(spot.id)}
                                  aria-label={spot.name}
                                  className="shrink-0 cursor-pointer"
                                >
                                  <SpotThumb spot={spot} className="h-12 w-16 rounded-lg" />
                                </button>

                                <div className="flex-1 min-w-0 space-y-2.5">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <div className="min-w-0">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() => onOpenSpotDetail(spot.id)}
                                          className="text-left font-display text-base font-bold text-[#F3F5F2] hover:text-[#E5A93B] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                                        >
                                          <span>{spot.name}</span>
                                          <ArrowUpRight
                                            className="h-3.5 w-3.5 text-[#7F968B]"
                                            aria-hidden="true"
                                          />
                                        </button>
                                        {isVisited && (
                                          <span className="text-xs font-medium text-[#6EE7B7]">
                                            · {t.explore.visitedBadge}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-xs text-[#8BA398]">
                                        {getRegionLabel(spot.region, lang)} ·{' '}
                                        {getCategoryLabel(spot.category, lang)} ·{' '}
                                        <span className="tabular-nums">
                                          {spot.durationHours} {t.common.hoursShort}
                                        </span>
                                      </p>
                                    </div>

                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <label className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#244236] bg-[#07110E] text-xs text-[#A8BEB4]">
                                        <Clock className="h-3 w-3 text-[#E5A93B]" aria-hidden="true" />
                                        <input
                                          type="time"
                                          value={stop.timeSlot}
                                          onChange={(e) =>
                                            handleUpdateStop(day.id, stop.instanceId, {
                                              timeSlot: e.target.value,
                                            })
                                          }
                                          aria-label={`${spot.name} time`}
                                          className="font-mono text-xs tabular-nums text-[#F3F5F2] bg-transparent focus:outline-none"
                                        />
                                      </label>

                                      <a
                                        href={mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${spot.name} — ${t.spotDetail.viewOnGoogleMaps}`}
                                        className="p-1.5 text-[#A8BEB4] hover:text-[#E5A93B] hover:bg-[#13261F] rounded-md transition-colors"
                                      >
                                        <MapPin className="h-4 w-4" />
                                      </a>

                                      <button
                                        type="button"
                                        onClick={() => onToggleVisited(spot.id)}
                                        aria-label={
                                          isVisited
                                            ? t.spotDetail.markedVisited
                                            : t.spotDetail.markVisited
                                        }
                                        className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                          isVisited
                                            ? 'bg-[#10B981] text-[#05120D]'
                                            : 'text-[#A8BEB4] hover:bg-[#13261F] hover:text-[#F3F5F2]'
                                        }`}
                                      >
                                        <Check className="h-3.5 w-3.5" />
                                      </button>

                                      <button
                                        type="button"
                                        onClick={() => handleMoveStopWithinDay(day.id, stopIdx, -1)}
                                        disabled={stopIdx === 0}
                                        aria-label={t.itinerary.moveUpAria}
                                        className="p-1.5 text-[#A8BEB4] hover:bg-[#13261F] hover:text-[#F3F5F2] rounded-md disabled:opacity-30 cursor-pointer"
                                      >
                                        <ArrowUp className="h-3.5 w-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleMoveStopWithinDay(day.id, stopIdx, 1)}
                                        disabled={stopIdx === day.stops.length - 1}
                                        aria-label={t.itinerary.moveDownAria}
                                        className="p-1.5 text-[#A8BEB4] hover:bg-[#13261F] hover:text-[#F3F5F2] rounded-md disabled:opacity-30 cursor-pointer"
                                      >
                                        <ArrowDown className="h-3.5 w-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveStop(day.id, stop.instanceId)}
                                        aria-label={t.itinerary.removeStopAria}
                                        className="p-1.5 text-[#7F968B] hover:text-[#FCA5A5] hover:bg-[#2A1215] rounded-md transition-colors cursor-pointer"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </div>

                                  <input
                                    type="text"
                                    value={stop.note}
                                    onChange={(e) =>
                                      handleUpdateStop(day.id, stop.instanceId, {
                                        note: e.target.value,
                                      })
                                    }
                                    placeholder={t.itinerary.notePlaceholder}
                                    className="w-full px-3 py-1.5 text-xs bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] placeholder:text-[#637C71] focus:border-[#E5A93B] focus:outline-none"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}

                    {dropTarget?.dayId === day.id &&
                      dropTarget.index === day.stops.length &&
                      day.stops.length > 0 && (
                        <div className="h-1 rounded-full bg-[#E5A93B] my-1.5" />
                      )}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
