import { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
  Layers,
  Loader2,
  Music,
  Palette,
  Sparkles,
  Type,
  Upload,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryLabel, getRegionLabel } from '../i18n/translations';
import type { BaliSpot } from '../types/bali';
import { parseJsonResponse } from '../utils/safeJson';

interface SpotAiCreativeStudioProps {
  spot: BaliSpot;
}

type StudioTab = 'text-video' | 'image-video' | 'music' | 'svg-layers';

interface SvgLayerItem {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  tintColor: string;
}

interface SvgTextItem {
  index: number;
  text: string;
}

function parseSanitizedSvgMetadata(
  svgMarkup: string,
  layerPrefix: string,
): {
  layers: SvgLayerItem[];
  texts: SvgTextItem[];
} {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return { layers: [], texts: [] };

    const topGroups = Array.from(svgEl.children).filter(
      (child) => child.tagName.toLowerCase() === 'g',
    );
    const groupTargets =
      topGroups.length > 0 ? topGroups : Array.from(svgEl.querySelectorAll('g')).slice(0, 10);

    const layers: SvgLayerItem[] = groupTargets.map((g, idx) => {
      const rawId = g.getAttribute('id') || `${layerPrefix.toLowerCase()}-${idx + 1}`;
      const cleanLabel = rawId.replace(/[_-]+/g, ' ').trim();
      return {
        index: idx,
        id: rawId,
        label: cleanLabel || `${layerPrefix} ${idx + 1}`,
        visible: g.getAttribute('display') !== 'none',
        tintColor: '',
      };
    });

    const textEls = Array.from(svgEl.querySelectorAll('text')).slice(0, 8);
    const texts: SvgTextItem[] = textEls.map((el, idx) => ({
      index: idx,
      text: el.textContent ?? '',
    }));

    return { layers, texts };
  } catch {
    return { layers: [], texts: [] };
  }
}

function applySvgEdits(
  baseSvg: string,
  layers: SvgLayerItem[],
  texts: SvgTextItem[],
): string {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(baseSvg, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return baseSvg;

    svgEl.setAttribute('width', '100%');
    svgEl.setAttribute('height', '100%');
    if (!svgEl.getAttribute('preserveAspectRatio')) {
      svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    }

    const topGroups = Array.from(svgEl.children).filter(
      (child) => child.tagName.toLowerCase() === 'g',
    );
    const groupTargets =
      topGroups.length > 0 ? topGroups : Array.from(svgEl.querySelectorAll('g')).slice(0, 10);

    const orderedNodes: Element[] = [];
    for (const layer of layers) {
      const node = groupTargets[layer.index];
      if (!node) continue;
      if (!layer.visible) {
        node.setAttribute('display', 'none');
      } else {
        node.removeAttribute('display');
      }
      if (layer.tintColor) {
        node.setAttribute('fill', layer.tintColor);
        const shapes = node.querySelectorAll('path, rect, circle, ellipse, polygon');
        shapes.forEach((shape) => {
          const currentFill = shape.getAttribute('fill');
          if (currentFill && currentFill !== 'none') {
            shape.setAttribute('fill', layer.tintColor);
          }
        });
      }
      orderedNodes.push(node);
    }

    if (topGroups.length > 0 && orderedNodes.length === topGroups.length) {
      orderedNodes.forEach((node) => {
        svgEl.appendChild(node);
      });
    }

    const textEls = Array.from(svgEl.querySelectorAll('text')).slice(0, 8);
    texts.forEach((item) => {
      const el = textEls[item.index];
      if (el) {
        el.textContent = item.text;
      }
    });

    const serializer = new XMLSerializer();
    return DOMPurify.sanitize(serializer.serializeToString(svgEl), {
      USE_PROFILES: { svg: true },
    });
  } catch {
    return baseSvg;
  }
}

export function SpotAiCreativeStudio({ spot }: SpotAiCreativeStudioProps) {
  const { lang, t } = useLanguage();
  const regionLabel = getRegionLabel(spot.region, lang);
  const categoryLabel = getCategoryLabel(spot.category, lang);

  const [activeTab, setActiveTab] = useState<StudioTab>('text-video');

  // 1. Text-to-Video state
  const [textVideoPrompt, setTextVideoPrompt] = useState('');
  const [textVideoRatio, setTextVideoRatio] = useState<'16:9' | '9:16'>('16:9');
  const [textVideoLoading, setTextVideoLoading] = useState(false);
  const [textVideoUrl, setTextVideoUrl] = useState<string | null>(null);
  const [textVideoError, setTextVideoError] = useState<string | null>(null);

  // 2. Image-to-Video state
  const [imgVideoPrompt, setImgVideoPrompt] = useState('');
  const [imgVideoRatio, setImgVideoRatio] = useState<'16:9' | '9:16'>('16:9');
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [uploadedMime, setUploadedMime] = useState<string>('image/jpeg');
  const [imgVideoLoading, setImgVideoLoading] = useState(false);
  const [imgVideoUrl, setImgVideoUrl] = useState<string | null>(null);
  const [imgVideoError, setImgVideoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 3. Music state
  const [musicPrompt, setMusicPrompt] = useState('');
  const [musicLength, setMusicLength] = useState<'clip' | 'full'>('clip');
  const [musicLoading, setMusicLoading] = useState(false);
  const [musicUrl, setMusicUrl] = useState<string | null>(null);
  const [musicLyrics, setMusicLyrics] = useState<string>('');
  const [musicError, setMusicError] = useState<string | null>(null);

  // 4. Layered SVG state
  const [svgPrompt, setSvgPrompt] = useState('');
  const [svgLoading, setSvgLoading] = useState(false);
  const [rawSanitizedSvg, setRawSanitizedSvg] = useState<string | null>(null);
  const [svgLayers, setSvgLayers] = useState<SvgLayerItem[]>([]);
  const [svgTexts, setSvgTexts] = useState<SvgTextItem[]>([]);
  const [svgError, setSvgError] = useState<string | null>(null);

  // Re-seed prompts whenever destination or language changes
  useEffect(() => {
    if (lang === 'tr') {
      setTextVideoPrompt(
        `Sinematik altın saat hava çekimi: ${spot.name} (${regionLabel}, Bali). ${spot.shortDescription} Yavaş kamera süzülüşü, tropikal ışık, yüksek gerçekçilik.`,
      );
      setImgVideoPrompt(
        `Bu fotoğraftaki ${spot.name} sahnesini nazikçe canlandır: yumuşak tropikal rüzgâr, hafif su veya bulut hareketi ve yavaş sinematik yakınlaşma.`,
      );
      setMusicPrompt(
        `Bali ${regionLabel} bölgesindeki ${spot.name} (${categoryLabel}) atmosferine uygun, geleneksel Balili gamelan tınıları, bambu flüt (suling), hafif okyanus veya yağmur ormanı ambiyansı ve sıcak akustik dokulu enstrümantal gezi müziği.`,
      );
    } else if (lang === 'de') {
      setTextVideoPrompt(
        `Kinoreife Luftaufnahme zur Goldenen Stunde: ${spot.name} (${regionLabel}, Bali). ${spot.shortDescription} Sanfte Kamerafahrt, warmes tropisches Licht, fotorealistisch.`,
      );
      setImgVideoPrompt(
        `Animiere diese Szene von ${spot.name} behutsam: leichte tropische Brise, sanfte Wasser- oder Wolkenbewegung und langsamer filmischer Zoom.`,
      );
      setMusicPrompt(
        `Atmosphärischer Bali-Soundtrack für ${spot.name} (${categoryLabel}) in ${regionLabel} mit balinesischem Gamelan, Bambusflöte (Suling), sanftem Meeres- oder Regenwald-Ambiente und warmen Akustikklängen.`,
      );
    } else {
      setTextVideoPrompt(
        `Cinematic golden-hour aerial shot of ${spot.name} (${regionLabel}, Bali). ${spot.shortDescription} Slow sweeping camera glide, warm tropical light, photorealistic detail.`,
      );
      setImgVideoPrompt(
        `Gently animate this ${spot.name} travel photo: soft tropical breeze, subtle water or cloud motion, and a slow cinematic camera push-in.`,
      );
      setMusicPrompt(
        `Atmospheric instrumental travel soundtrack inspired by ${spot.name} (${categoryLabel}) in ${regionLabel}, Bali—traditional Balinese gamelan chimes, bamboo suling flute, gentle ocean or rainforest ambience, and warm acoustic textures.`,
      );
    }

    setSvgPrompt(
      `Vintage editorial Bali travel postcard poster of ${spot.name} in ${regionLabel}, Bali. Layered flat vector illustration with distinct background sky, landscape silhouette, tropical foliage, warm lantern amber accents, and clean title typography "${spot.name}".`,
    );
  }, [spot.id, spot.name, spot.shortDescription, regionLabel, categoryLabel, lang]);

  // Clear generated outputs only when switching to a different spot
  useEffect(() => {
    setTextVideoUrl(null);
    setTextVideoError(null);
    setImgVideoUrl(null);
    setImgVideoError(null);
    setMusicUrl(null);
    setMusicLyrics('');
    setMusicError(null);
    setRawSanitizedSvg(null);
    setSvgLayers([]);
    setSvgTexts([]);
    setSvgError(null);
  }, [spot.id]);

  const renderedSvg = useMemo(() => {
    if (!rawSanitizedSvg) return null;
    return applySvgEdits(rawSanitizedSvg, svgLayers, svgTexts);
  }, [rawSanitizedSvg, svgLayers, svgTexts]);

  const handleGenerateTextVideo = async () => {
    if (!textVideoPrompt.trim() || textVideoLoading) return;
    setTextVideoLoading(true);
    setTextVideoError(null);
    try {
      const res = await fetch('/api/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textVideoPrompt.trim(),
          aspectRatio: textVideoRatio,
        }),
      });
      const parsed = await parseJsonResponse<{ videoDataUrl?: string; error?: string }>(res);
      if (!parsed.ok || !parsed.isJson || !parsed.data?.videoDataUrl) {
        throw new Error(parsed.data?.error || t.studio.videoError);
      }
      setTextVideoUrl(parsed.data.videoDataUrl);
    } catch (err) {
      setTextVideoError(err instanceof Error ? err.message : t.studio.videoError);
    } finally {
      setTextVideoLoading(false);
    }
  };

  const handleImageFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setImgVideoError(t.studio.invalidImageFormat);
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setImgVideoError(t.studio.imageTooLarge);
      return;
    }

    setImgVideoError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result.includes(',')) return;
      const [, base64] = result.split(',');
      setUploadedPreview(result);
      setUploadedBase64(base64);
      setUploadedMime(file.type || 'image/jpeg');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateImageVideo = async () => {
    if (!uploadedBase64 || !imgVideoPrompt.trim() || imgVideoLoading) return;
    setImgVideoLoading(true);
    setImgVideoError(null);
    try {
      const res = await fetch('/api/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imgVideoPrompt.trim(),
          aspectRatio: imgVideoRatio,
          imageBase64: uploadedBase64,
          imageMimeType: uploadedMime,
        }),
      });
      const parsed = await parseJsonResponse<{ videoDataUrl?: string; error?: string }>(res);
      if (!parsed.ok || !parsed.isJson || !parsed.data?.videoDataUrl) {
        throw new Error(parsed.data?.error || t.studio.imgVideoError);
      }
      setImgVideoUrl(parsed.data.videoDataUrl);
    } catch (err) {
      setImgVideoError(err instanceof Error ? err.message : t.studio.imgVideoError);
    } finally {
      setImgVideoLoading(false);
    }
  };

  const handleGenerateMusic = async () => {
    if (!musicPrompt.trim() || musicLoading) return;
    setMusicLoading(true);
    setMusicError(null);
    try {
      const res = await fetch('/api/music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: musicPrompt.trim(),
          length: musicLength,
        }),
      });
      const parsed = await parseJsonResponse<{
        audioDataUrl?: string;
        lyrics?: string;
        error?: string;
      }>(res);
      if (!parsed.ok || !parsed.isJson || !parsed.data?.audioDataUrl) {
        throw new Error(parsed.data?.error || t.studio.musicError);
      }
      setMusicUrl(parsed.data.audioDataUrl);
      setMusicLyrics(parsed.data.lyrics ?? '');
    } catch (err) {
      setMusicError(err instanceof Error ? err.message : t.studio.musicError);
    } finally {
      setMusicLoading(false);
    }
  };

  const handleGenerateLayeredSvg = async () => {
    if (!svgPrompt.trim() || svgLoading) return;
    setSvgLoading(true);
    setSvgError(null);
    try {
      const res = await fetch('/api/layered-svg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: svgPrompt.trim() }),
      });
      const parsed = await parseJsonResponse<{ svg?: string; error?: string }>(res);
      if (!parsed.ok || !parsed.isJson || !parsed.data?.svg) {
        throw new Error(parsed.data?.error || t.studio.svgError);
      }
      const cleanSvg = DOMPurify.sanitize(parsed.data.svg, { USE_PROFILES: { svg: true } });
      const layerPrefix = lang === 'tr' ? 'Katman' : lang === 'de' ? 'Ebene' : 'Layer';
      const { layers, texts } = parseSanitizedSvgMetadata(cleanSvg, layerPrefix);
      setRawSanitizedSvg(cleanSvg);
      setSvgLayers(layers);
      setSvgTexts(texts);
    } catch (err) {
      setSvgError(err instanceof Error ? err.message : t.studio.svgError);
    } finally {
      setSvgLoading(false);
    }
  };

  const handleMoveLayer = (pos: number, delta: -1 | 1) => {
    const nextPos = pos + delta;
    if (nextPos < 0 || nextPos >= svgLayers.length) return;
    setSvgLayers((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(pos, 1);
      copy.splice(nextPos, 0, moved);
      return copy;
    });
  };

  const handleDownloadSvg = () => {
    if (!renderedSvg) return;
    const blob = new Blob([renderedSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${spot.id}-postcard.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const tabs: Array<{ id: StudioTab; label: string; icon: typeof Film }> = [
    { id: 'text-video', label: t.studio.tabTextVideo, icon: Film },
    { id: 'image-video', label: t.studio.tabImageVideo, icon: ImageIcon },
    { id: 'music', label: t.studio.tabMusic, icon: Music },
    { id: 'svg-layers', label: t.studio.tabSvg, icon: Layers },
  ];

  return (
    <section
      aria-labelledby="ai-studio-heading"
      className="rounded-2xl border border-[#234135] bg-gradient-to-br from-[#0F211B] via-[#0D1C17] to-[#091511] overflow-hidden"
    >
      <div className="p-5 sm:p-6 border-b border-[#1A3128]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E5A93B]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t.studio.kickerPrefix} · {spot.name}
              </span>
            </p>
            <h2
              id="ai-studio-heading"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F3F5F2]"
            >
              {t.studio.heading}
            </h2>
            <p className="mt-1 text-xs text-[#9BB2A7]">{t.studio.subtitle}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#E5A93B] text-[#07110E] border-[#E5A93B]'
                    : 'bg-[#08130F] text-[#B5C4BC] border-[#1E372D] hover:text-[#F3F5F2] hover:border-[#325748]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* TAB 1: TEXT TO VIDEO */}
        {activeTab === 'text-video' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label
                  htmlFor="text-video-prompt"
                  className="block text-xs font-semibold text-[#C8D6CF]"
                >
                  {t.studio.scenePromptLabel}
                </label>
                <textarea
                  id="text-video-prompt"
                  rows={4}
                  value={textVideoPrompt}
                  onChange={(e) => setTextVideoPrompt(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#9BB2A7]">{t.studio.aspectRatio}</span>
                <div className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-lg">
                  {(['16:9', '9:16'] as const).map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setTextVideoRatio(ratio)}
                      className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                        textVideoRatio === ratio
                          ? 'bg-[#E5A93B] text-[#07110E]'
                          : 'text-[#8BA398] hover:text-[#F3F5F2]'
                      }`}
                    >
                      {ratio === '16:9' ? t.studio.landscape : t.studio.portrait}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleGenerateTextVideo()}
                disabled={textVideoLoading || !textVideoPrompt.trim()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
              >
                {textVideoLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t.studio.generatingVideo}</span>
                  </>
                ) : (
                  <>
                    <Film className="h-4 w-4" aria-hidden="true" />
                    <span>{t.studio.generateVideoBtn}</span>
                  </>
                )}
              </button>

              {textVideoError && (
                <p className="text-xs text-[#FCA5A5] bg-[#2A1215] border border-[#7F1D1D] rounded-lg px-3 py-2">
                  {textVideoError}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#1E372D] bg-[#07110E] min-h-[260px] flex flex-col items-center justify-center p-4">
              {textVideoUrl ? (
                <div className="w-full space-y-3">
                  <video
                    src={textVideoUrl}
                    controls
                    playsInline
                    className={`w-full rounded-lg bg-black ${
                      textVideoRatio === '9:16' ? 'max-h-[420px] mx-auto w-auto' : 'aspect-video'
                    }`}
                  />
                  <div className="flex justify-end">
                    <a
                      href={textVideoUrl}
                      download={`${spot.id}-video.mp4`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.studio.downloadVideo}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 px-4 max-w-sm">
                  <Film className="h-8 w-8 text-[#355A4B] mx-auto" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-[#C8D6CF]">
                    {textVideoLoading
                      ? t.studio.videoWaiting
                      : t.studio.videoPlaceholder(spot.name)}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: IMAGE TO VIDEO */}
        {activeTab === 'image-video' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#C8D6CF]">
                  {t.studio.uploadPhotoLabel}
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-1.5 w-full rounded-xl border border-dashed border-[#2C5042] hover:border-[#E5A93B] bg-[#07110E] p-4 text-center transition-colors cursor-pointer"
                >
                  {uploadedPreview ? (
                    <div className="space-y-2">
                      <img
                        src={uploadedPreview}
                        alt={spot.name}
                        className="h-36 w-full object-cover rounded-lg"
                      />
                      <span className="inline-block text-xs text-[#E5A93B] font-medium">
                        {t.studio.chooseAnotherPhoto}
                      </span>
                    </div>
                  ) : (
                    <div className="py-4">
                      <Upload className="h-6 w-6 text-[#E5A93B] mx-auto" aria-hidden="true" />
                      <p className="mt-2 text-xs font-semibold text-[#F3F5F2]">
                        {t.studio.selectPhotoTitle}
                      </p>
                      <p className="mt-1 text-[11px] text-[#7F968B]">{t.studio.selectPhotoHint}</p>
                    </div>
                  )}
                </button>
              </div>

              <div>
                <label
                  htmlFor="img-video-prompt"
                  className="block text-xs font-semibold text-[#C8D6CF]"
                >
                  {t.studio.motionPromptLabel}
                </label>
                <textarea
                  id="img-video-prompt"
                  rows={3}
                  value={imgVideoPrompt}
                  onChange={(e) => setImgVideoPrompt(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#9BB2A7]">{t.studio.aspectRatio}</span>
                <div className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-lg">
                  {(['16:9', '9:16'] as const).map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setImgVideoRatio(ratio)}
                      className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                        imgVideoRatio === ratio
                          ? 'bg-[#E5A93B] text-[#07110E]'
                          : 'text-[#8BA398] hover:text-[#F3F5F2]'
                      }`}
                    >
                      {ratio === '16:9' ? t.studio.landscape : t.studio.portrait}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleGenerateImageVideo()}
                disabled={imgVideoLoading || !uploadedBase64 || !imgVideoPrompt.trim()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
              >
                {imgVideoLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t.studio.animatingPhoto}</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                    <span>{t.studio.animatePhotoBtn}</span>
                  </>
                )}
              </button>

              {imgVideoError && (
                <p className="text-xs text-[#FCA5A5] bg-[#2A1215] border border-[#7F1D1D] rounded-lg px-3 py-2">
                  {imgVideoError}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#1E372D] bg-[#07110E] min-h-[280px] flex flex-col items-center justify-center p-4">
              {imgVideoUrl ? (
                <div className="w-full space-y-3">
                  <video
                    src={imgVideoUrl}
                    controls
                    playsInline
                    className={`w-full rounded-lg bg-black ${
                      imgVideoRatio === '9:16' ? 'max-h-[420px] mx-auto w-auto' : 'aspect-video'
                    }`}
                  />
                  <div className="flex justify-end">
                    <a
                      href={imgVideoUrl}
                      download={`${spot.id}-animation.mp4`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.studio.downloadAnimation}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 px-4 max-w-sm">
                  <ImageIcon className="h-8 w-8 text-[#355A4B] mx-auto" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-[#C8D6CF]">
                    {imgVideoLoading ? t.studio.imgVideoWaiting : t.studio.imgVideoPlaceholder}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SOUNDTRACK */}
        {activeTab === 'music' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label
                  htmlFor="music-prompt"
                  className="block text-xs font-semibold text-[#C8D6CF]"
                >
                  {t.studio.musicPromptLabel}
                </label>
                <textarea
                  id="music-prompt"
                  rows={4}
                  value={musicPrompt}
                  onChange={(e) => setMusicPrompt(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#9BB2A7]">{t.studio.trackLength}</span>
                <div className="inline-flex p-0.5 bg-[#07110E] border border-[#1E372D] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMusicLength('clip')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      musicLength === 'clip'
                        ? 'bg-[#E5A93B] text-[#07110E]'
                        : 'text-[#8BA398] hover:text-[#F3F5F2]'
                    }`}
                  >
                    {t.studio.clip30s}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMusicLength('full')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      musicLength === 'full'
                        ? 'bg-[#E5A93B] text-[#07110E]'
                        : 'text-[#8BA398] hover:text-[#F3F5F2]'
                    }`}
                  >
                    {t.studio.fullTrack}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleGenerateMusic()}
                disabled={musicLoading || !musicPrompt.trim()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
              >
                {musicLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t.studio.composingMusic}</span>
                  </>
                ) : (
                  <>
                    <Music className="h-4 w-4" aria-hidden="true" />
                    <span>{t.studio.composeMusicBtn}</span>
                  </>
                )}
              </button>

              {musicError && (
                <p className="text-xs text-[#FCA5A5] bg-[#2A1215] border border-[#7F1D1D] rounded-lg px-3 py-2">
                  {musicError}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#1E372D] bg-[#07110E] min-h-[240px] flex flex-col items-center justify-center p-6">
              {musicUrl ? (
                <div className="w-full space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-mono text-[#6EE7B7]">{t.studio.composedBadge}</p>
                      <p className="font-display text-base font-bold text-[#F3F5F2]">
                        {spot.name} — {t.studio.soundtrackSuffix}
                      </p>
                    </div>
                    <a
                      href={musicUrl}
                      download={`${spot.id}-soundtrack.mp3`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:text-[#F5C45E]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.studio.downloadBtn}</span>
                    </a>
                  </div>

                  <audio src={musicUrl} controls className="w-full" />

                  {musicLyrics && (
                    <div className="rounded-lg border border-[#1A3128] bg-[#0D1C17] p-3.5 max-h-40 overflow-y-auto">
                      <p className="text-[11px] font-semibold text-[#E5A93B]">
                        {t.studio.lyricsHeading}
                      </p>
                      <p className="mt-1.5 text-xs text-[#B5C4BC] whitespace-pre-wrap leading-relaxed">
                        {musicLyrics}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-6 px-4 max-w-sm">
                  <Music className="h-8 w-8 text-[#355A4B] mx-auto" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-[#C8D6CF]">
                    {musicLoading ? t.studio.musicWaiting : t.studio.musicPlaceholder}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: LAYERED SVG POSTCARD */}
        {activeTab === 'svg-layers' && (
          <div className="space-y-5">
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                value={svgPrompt}
                onChange={(e) => setSvgPrompt(e.target.value)}
                aria-label={t.studio.svgPromptAria}
                className="flex-1 px-3.5 py-2.5 text-sm bg-[#07110E] border border-[#1E372D] rounded-xl text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void handleGenerateLayeredSvg()}
                disabled={svgLoading || !svgPrompt.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-xl transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
              >
                {svgLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t.studio.generatingLayers}</span>
                  </>
                ) : (
                  <>
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>{t.studio.generatePostcardBtn}</span>
                  </>
                )}
              </button>
            </div>

            {svgError && (
              <p className="text-xs text-[#FCA5A5] bg-[#2A1215] border border-[#7F1D1D] rounded-lg px-3 py-2">
                {svgError}
              </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 rounded-xl border border-[#1E372D] bg-[#07110E] p-4 min-h-[320px] flex flex-col items-center justify-center">
                {renderedSvg ? (
                  <div className="w-full space-y-3">
                    <div
                      className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#0E1E18] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: renderedSvg }}
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#8BA398]">
                        {t.studio.layersSummary(svgLayers.length, svgTexts.length)}
                      </span>
                      <button
                        type="button"
                        onClick={handleDownloadSvg}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 font-semibold text-[#07110E] bg-[#E5A93B] hover:bg-[#F2BC57] rounded-lg transition-colors cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.studio.downloadSvgBtn}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 px-4 max-w-sm">
                    <Layers className="h-8 w-8 text-[#355A4B] mx-auto" aria-hidden="true" />
                    <p className="mt-3 text-sm font-medium text-[#C8D6CF]">
                      {svgLoading ? t.studio.svgWaiting : t.studio.svgPlaceholder}
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#1E372D] bg-[#0A1712] p-4 space-y-5">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.studio.layerManagerTitle}</span>
                  </div>

                  {svgLayers.length === 0 ? (
                    <p className="mt-2 text-xs text-[#7F968B]">{t.studio.layerManagerEmpty}</p>
                  ) : (
                    <div className="mt-2.5 space-y-2 max-h-[220px] overflow-y-auto pr-1">
                      {svgLayers.map((layer, pos) => (
                        <div
                          key={`${layer.id}-${layer.index}`}
                          className="flex items-center justify-between gap-2 rounded-lg border border-[#1B3329] bg-[#07110E] px-2.5 py-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <button
                              type="button"
                              onClick={() =>
                                setSvgLayers((prev) =>
                                  prev.map((item, i) =>
                                    i === pos ? { ...item, visible: !item.visible } : item,
                                  ),
                                )
                              }
                              aria-label={layer.label}
                              className={`p-1 rounded cursor-pointer ${
                                layer.visible ? 'text-[#6EE7B7]' : 'text-[#5C756A]'
                              }`}
                            >
                              {layer.visible ? (
                                <Eye className="h-3.5 w-3.5" />
                              ) : (
                                <EyeOff className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <span className="text-xs text-[#E8EDE9] truncate capitalize">
                              {layer.label}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <label className="inline-flex items-center p-1 rounded hover:bg-[#13261F] cursor-pointer">
                              <Palette className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                              <input
                                type="color"
                                value={layer.tintColor || '#E5A93B'}
                                onChange={(e) => {
                                  const nextColor = e.target.value;
                                  setSvgLayers((prev) =>
                                    prev.map((item, i) =>
                                      i === pos ? { ...item, tintColor: nextColor } : item,
                                    ),
                                  );
                                }}
                                className="sr-only"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => handleMoveLayer(pos, -1)}
                              disabled={pos === 0}
                              aria-label="Move layer up"
                              className="p-1 text-[#9BB2A7] hover:text-[#F3F5F2] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveLayer(pos, 1)}
                              disabled={pos === svgLayers.length - 1}
                              aria-label="Move layer down"
                              className="p-1 text-[#9BB2A7] hover:text-[#F3F5F2] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {svgTexts.length > 0 && (
                  <div className="pt-4 border-t border-[#1A3128]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7]">
                      <Type className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.studio.liveTextEditing}</span>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {svgTexts.map((txt, idx) => (
                        <input
                          key={txt.index}
                          type="text"
                          value={txt.text}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSvgTexts((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, text: val } : item,
                              ),
                            );
                          }}
                          aria-label={`${t.studio.liveTextEditing} ${idx + 1}`}
                          className="w-full px-3 py-1.5 text-xs bg-[#07110E] border border-[#1E372D] rounded-lg text-[#F3F5F2] focus:border-[#E5A93B] focus:outline-none"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
