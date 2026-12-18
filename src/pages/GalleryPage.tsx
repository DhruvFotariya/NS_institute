import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, SkipBack, SkipForward, Video, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SvgLayerStudio } from '../components/SvgLayerStudio';
import { GALLERY_PHOTOS, VIDEO_GALLERY_ITEMS } from '../data/instituteData';

export function GalleryPage() {
  const [activeTab, setActiveTab] = useState<'campus' | 'videos' | 'studio'>('campus');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Interactive Video Showcase Reel state
  const [selectedReelIndex, setSelectedReelIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeReel = VIDEO_GALLERY_ITEMS[selectedReelIndex] ?? VIDEO_GALLERY_ITEMS[0];
  const activeScene = activeReel.scenes[sceneIndex] ?? activeReel.scenes[0];

  useEffect(() => {
    if (!isPlaying || activeTab !== 'videos') return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % activeReel.scenes.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeTab, activeReel.scenes.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  const handleSelectReel = (idx: number) => {
    setSelectedReelIndex(idx);
    setSceneIndex(0);
    setIsPlaying(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D8E4EE] pb-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
            Photo, Video &amp; Design Studio
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
            Photo &amp; Video Gallery
          </h1>
          <p className="text-base text-[#425669] leading-relaxed">
            Browse campus classroom photos, watch step-by-step training video reels for Aari Work,
            Makeup, MS-CIT, and Mehendi Art, or customize institute certificates.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Gallery sections"
          className="inline-flex flex-wrap p-1 bg-[#EAF2F8] rounded-lg self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'campus'}
            onClick={() => setActiveTab('campus')}
            className={`px-4 py-2 text-xs font-medium rounded-md whitespace-nowrap ${
              activeTab === 'campus'
                ? 'bg-[#0277B5] text-white'
                : 'text-[#425669] hover:text-[#0F2438]'
            }`}
          >
            Campus Photos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'videos'}
            onClick={() => setActiveTab('videos')}
            className={`px-4 py-2 text-xs font-medium rounded-md whitespace-nowrap ${
              activeTab === 'videos'
                ? 'bg-[#0277B5] text-white'
                : 'text-[#425669] hover:text-[#0F2438]'
            }`}
          >
            Training Videos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'studio'}
            onClick={() => setActiveTab('studio')}
            className={`px-4 py-2 text-xs font-medium rounded-md whitespace-nowrap ${
              activeTab === 'studio'
                ? 'bg-[#0277B5] text-white'
                : 'text-[#425669] hover:text-[#0F2438]'
            }`}
          >
            Editable Layer Studio
          </button>
        </div>
      </div>

      {activeTab === 'campus' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <article
              key={photo.id}
              className={`bg-white border border-[#D8E4EE] rounded-xl overflow-hidden flex flex-col ${
                index === 0 || index === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[16/10] w-full bg-[#EAF2F8] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#0277B5]"
              >
                <ResilientImage
                  src={photo.imageUrl}
                  alt={photo.imageAlt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>
              <div className="p-5 space-y-1.5">
                <p className="text-xs font-mono text-[#0277B5]">{photo.location}</p>
                <h2 className="font-display text-lg font-semibold text-[#0F2438]">{photo.title}</h2>
                <p className="text-sm text-[#425669] leading-relaxed">{photo.caption}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Video Showcase Player */}
          <div className="lg:col-span-8 bg-white border border-[#D8E4EE] rounded-xl overflow-hidden">
            <div className="relative aspect-video bg-[#0F2438] overflow-hidden">
              <ResilientImage
                src={activeScene.imageUrl}
                alt={activeScene.imageAlt}
                fallbackTitle={activeScene.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1926]/90 via-[#0A1926]/55 to-transparent p-5 sm:p-6 text-white space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#7DD3FC]">
                  <span>{activeReel.courseTag}</span>
                  <span>
                    Scene {sceneIndex + 1} / {activeReel.scenes.length} · {activeReel.totalDurationLabel}
                  </span>
                </div>
                <h2 className="font-display text-lg sm:text-xl font-semibold">
                  {activeScene.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 max-w-2xl leading-relaxed">
                  {activeScene.caption}
                </p>
              </div>
            </div>

            {/* Playback & Scrubber Controls */}
            <div className="p-5 space-y-4 bg-white border-t border-[#D8E4EE]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-base font-semibold text-[#0F2438]">
                    {activeReel.title}
                  </p>
                  <p className="text-xs text-[#425669]">Trainer: {activeReel.trainerName}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous scene"
                    onClick={() =>
                      setSceneIndex(
                        (sceneIndex - 1 + activeReel.scenes.length) % activeReel.scenes.length
                      )
                    }
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#C6D7E6] text-[#0F2438] hover:bg-[#F0F6FA]"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Pause Reel
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Play Reel
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Next scene"
                    onClick={() => setSceneIndex((sceneIndex + 1) % activeReel.scenes.length)}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#C6D7E6] text-[#0F2438] hover:bg-[#F0F6FA]"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {activeReel.scenes.map((scene, idx) => {
                  const selected = idx === sceneIndex;
                  return (
                    <button
                      key={scene.title}
                      type="button"
                      onClick={() => setSceneIndex(idx)}
                      className={`text-left p-2.5 rounded-lg border transition-colors ${
                        selected
                          ? 'border-[#0277B5] bg-[#EAF6FC]'
                          : 'border-[#D8E4EE] bg-[#F7FAFD] hover:bg-white'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#0F2438] truncate">{scene.title}</p>
                      <p className="text-[11px] font-mono text-[#5B7083]">
                        0:{String(idx * 6).padStart(2, '0')} – 0:{String((idx + 1) * 6).padStart(2, '0')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Playlist Selector */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
              <Video className="w-4 h-4" aria-hidden="true" />
              <span>Classroom Training Reels</span>
            </div>

            <div className="space-y-3">
              {VIDEO_GALLERY_ITEMS.map((reel, idx) => {
                const active = idx === selectedReelIndex;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => handleSelectReel(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors space-y-1.5 ${
                      active
                        ? 'bg-[#EAF6FC] border-[#0277B5]'
                        : 'bg-white border-[#D8E4EE] hover:bg-[#F7FAFD]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[#C81E24] font-semibold">{reel.courseTag}</span>
                      <span className="text-[#0277B5]">{reel.totalDurationLabel}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#0F2438]">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-[#425669] leading-relaxed">{reel.summary}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'studio' && <SvgLayerStudio />}

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0A1926]/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="max-w-4xl w-full bg-white rounded-xl overflow-hidden border border-[#D8E4EE]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D8E4EE]">
              <div>
                <p className="text-sm font-semibold text-[#0F2438]">{activePhoto.title}</p>
                <p className="text-xs text-[#5B7083]">{activePhoto.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#D8E4EE] text-[#0F2438] hover:bg-[#F0F6FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#EAF2F8] max-h-[68vh] overflow-hidden">
              <ResilientImage
                src={activePhoto.imageUrl}
                alt={activePhoto.imageAlt}
                fallbackTitle={activePhoto.title}
                className="w-full max-h-[68vh] object-contain"
              />
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-[#D8E4EE]">
              <p className="text-xs sm:text-sm text-[#425669]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#D8E4EE] hover:bg-[#F0F6FA]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)}
                  aria-label="Next photo"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#D8E4EE] hover:bg-[#F0F6FA]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
