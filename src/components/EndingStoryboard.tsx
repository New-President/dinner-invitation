'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MailCheck,
  Send,
  UtensilsCrossed,
} from 'lucide-react';
import {
  STORYBOARD_SCENES,
  resolveStoryDirection,
  stepStorySceneIndex,
  type StorySceneContext,
} from '@/lib/storyboard';
import { MINI_STAGE_CLEARANCE_PX } from '@/lib/mini-companion';
import { DINNER_SCHEDULE } from '@/lib/calendar';
import { AddToCalendarMenu } from './AddToCalendarMenu';
import { CheerFatCat } from './CheerFatCat';
import { WipScene } from './WipScene';

export interface EndingStoryboardProps {
  readonly context: StorySceneContext;
  readonly sceneIndex: number;
  readonly onSelectScene: (nextIndex: number) => void;
  readonly headingRef: React.RefObject<HTMLHeadingElement | null>;
  readonly showCutePopup: boolean;
  readonly onDismissCutePopup: () => void;
}

export function EndingStoryboard({
  context,
  sceneIndex,
  onSelectScene,
  headingRef,
  showCutePopup,
  onDismissCutePopup,
}: EndingStoryboardProps): React.JSX.Element {
  const [slideDirection, setSlideDirection] = useState<'forward' | 'backward' | null>(null);
  const [liveStatus, setLiveStatus] = useState<string>('');
  const prevIndexRef = useRef<number>(sceneIndex);
  const isFirstMountRef = useRef<boolean>(true);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);

  const totalScenes = STORYBOARD_SCENES.length;
  const activeScene = STORYBOARD_SCENES[sceneIndex] ?? STORYBOARD_SCENES[0];
  const prevIndex = stepStorySceneIndex(sceneIndex, -1, totalScenes);
  const nextIndex = stepStorySceneIndex(sceneIndex, 1, totalScenes);
  const prevScene = STORYBOARD_SCENES[prevIndex] ?? STORYBOARD_SCENES[0];
  const nextScene = STORYBOARD_SCENES[nextIndex] ?? STORYBOARD_SCENES[0];

  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      prevIndexRef.current = sceneIndex;
      return;
    }

    if (prevIndexRef.current !== sceneIndex) {
      const dir = resolveStoryDirection(prevIndexRef.current, sceneIndex);
      setSlideDirection(dir);
      setLiveStatus(`Scene ${sceneIndex + 1} of ${totalScenes}: ${activeScene.title}`);
      prevIndexRef.current = sceneIndex;
    }

    const track = carouselTrackRef.current;
    if (track) {
      const activeBtn = track.querySelector<HTMLButtonElement>(`[data-scene-id="${activeScene.id}"]`);
      if (activeBtn) {
        const trackWidth = track.clientWidth;
        const btnLeft = activeBtn.offsetLeft;
        const btnWidth = activeBtn.offsetWidth;
        const targetLeft = btnLeft - (trackWidth / 2) + (btnWidth / 2);
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        track.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    }
  }, [sceneIndex, activeScene.id, activeScene.title, totalScenes]);

  const handlePrev = () => {
    onSelectScene(prevIndex);
  };

  const handleNext = () => {
    onSelectScene(nextIndex);
  };

  const panelAnimationClass =
    slideDirection === 'forward'
      ? 'storyboard-panel-forward'
      : slideDirection === 'backward'
        ? 'storyboard-panel-backward'
        : '';

  const { restaurant, regionMeta, region, comment, confirmedName, wasDelivered, timestampSGT, manualEmailHref } = context;

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="thank-you-heading"
      style={activeScene.stage.mode === 'dinner-table' ? { paddingBottom: MINI_STAGE_CLEARANCE_PX + 16 } : undefined}
      className="min-h-dvh w-full overflow-x-clip bg-gradient-to-br from-[var(--page-from)] via-[var(--page-via)] to-[var(--page-to)] p-2.5 sm:p-5 flex items-center justify-center"
    >
      <p className="visually-hidden" role="status" aria-live="polite">
        {liveStatus}
      </p>

      <div className="w-full max-w-[1488px] flex flex-col gap-2.5 md:grid md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-3 lg:gap-4">
        <div className="md:hidden sticky top-[max(0.5rem,env(safe-area-inset-top))] z-40 flex items-center justify-between gap-2 rounded-2xl bg-[var(--surface-card)]/95 backdrop-blur border border-white/15 px-2.5 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
          <button
            type="button"
            data-testid="storyboard-prev-mobile"
            onClick={handlePrev}
            aria-label={`Previous scene: ${prevScene.title}`}
            className="min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 inline-flex items-center gap-1 cursor-pointer touch-manipulation"
          >
            <ChevronLeft className="w-4 h-4 text-amber-200" />
            <span className="text-xs font-bold text-rose-100">Prev</span>
          </button>

          <span className="text-xs font-extrabold text-amber-200 truncate">
            {activeScene.chapter} · {sceneIndex + 1} / {totalScenes}
          </span>

          <button
            type="button"
            data-testid="storyboard-next-mobile"
            onClick={handleNext}
            aria-label={`Next scene: ${nextScene.title}`}
            className="min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 inline-flex items-center gap-1 cursor-pointer touch-manipulation"
          >
            <span className="text-xs font-bold text-rose-100">Next</span>
            <ChevronRight className="w-4 h-4 text-amber-200" />
          </button>
        </div>

        <button
          type="button"
          data-testid="storyboard-prev"
          onClick={handlePrev}
          aria-label={`Previous scene: ${prevScene.title}`}
          className="hidden md:inline-flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-full bg-[var(--surface-card)]/95 hover:bg-rose-500/25 border-2 border-rose-400/45 hover:border-amber-300 text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-all cursor-pointer touch-manipulation focus-visible:outline-3 focus-visible:outline-amber-300 focus-visible:outline-offset-2"
        >
          <ChevronLeft className="w-6 h-6 text-amber-200" />
        </button>

        <div
          style={{ maxWidth: '1400px' }}
          className="w-full mx-auto rounded-[24px] sm:rounded-[32px] bg-[var(--surface-card)] border-2 border-rose-400/40 shadow-[0_24px_60px_var(--glow)] overflow-hidden flex flex-col"
        >
          <div className="relative bg-gradient-to-br from-rose-600 via-pink-600 to-purple-700 px-4 sm:px-6 py-2.5 sm:py-3 text-center text-white overflow-hidden shrink-0">
            {activeScene.id === 'dinner-confirmed' ? (
              <>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200 mb-1">
                  <span>Scene 01 of {totalScenes}</span>
                </div>
                <h1
                  id="thank-you-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-xl sm:text-4xl font-extrabold tracking-tight focus:outline-none"
                >
                  Awesome, Dinner is Set! 🎉
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-rose-100 max-w-xl mx-auto">
                  {wasDelivered
                    ? 'Thank you! Your restaurant pick and message have been sent to '
                    : 'Almost there! Your pick could not be sent automatically to '}
                  <span className="font-bold text-white">Yong Zi Ren</span>.
                </p>
              </>
            ) : (
              <>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200 mb-1">
                  <span>Scene 02 of {totalScenes}</span>
                </div>
                <h1
                  id="thank-you-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-xl sm:text-4xl font-extrabold tracking-tight focus:outline-none"
                >
                  WIP 🚧
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-rose-100 max-w-xl mx-auto">
                  This scene is still a work in progress.
                </p>
              </>
            )}
          </div>

          {/* Mobile-Only Floating Pop-Up Toast (Scene 1 only) */}
          {activeScene.id === 'dinner-confirmed' && showCutePopup && (
            <div
              style={{ bottom: MINI_STAGE_CLEARANCE_PX + 40 }}
              className="md:hidden fixed left-1/2 -translate-x-1/2 z-50 pointer-events-auto motion-safe:animate-bounce"
            >
              <button
                type="button"
                onClick={() => {
                  onDismissCutePopup();
                  document
                    .getElementById('cute-cat-section')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 text-[#231728] px-4 py-2 text-xs font-extrabold shadow-[0_12px_30px_rgba(0,0,0,0.75)] border-2 border-white inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>🐾 Psst… something cute lies below!</span>
                <span className="rounded-full bg-[#231728] text-amber-300 px-2 py-0.5 text-[10px] font-black shrink-0">
                  Tap ↓
                </span>
              </button>
            </div>
          )}

          {/* Animated Scene Viewport */}
          <div key={activeScene.id} className={`flex-1 flex flex-col ${panelAnimationClass}`}>
            {activeScene.id === 'dinner-confirmed' ? (
              <div className="p-3.5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch flex-1">
                {/* Left Half (50%): Confirmed Dinner & Message Details */}
                <div className="flex flex-col justify-between space-y-4">
                  {wasDelivered ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-950/60 border border-emerald-400/30 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-emerald-200">
                      <span className="inline-flex items-center gap-2 font-bold">
                        <MailCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        Sent to Yong Zi Ren
                      </span>
                      <span className="text-emerald-300 font-medium">{timestampSGT}</span>
                    </div>
                  ) : (
                    <div
                      role="alert"
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-amber-950/60 border border-amber-400/45 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-amber-200"
                    >
                      <span className="font-bold">⚠️ Not sent yet</span>
                      <a
                        href={manualEmailHref}
                        className="btn-primary btn-sm inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs"
                      >
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        Email it to Yong Zi Ren
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-1 grid-rows-[auto_minmax(280px,1fr)] gap-4 rounded-3xl bg-[var(--surface-deep)] text-white p-4 sm:p-5 border border-white/10 flex-1">
                    <div className="flex flex-col gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-rose-500 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                          {regionMeta.name} ({region.toUpperCase()})
                        </span>
                        <h2 className="mt-2 text-xl sm:text-3xl font-extrabold text-white leading-tight">
                          {restaurant.name}{' '}
                          {restaurant.chineseName && (
                            <span className="font-normal text-rose-200">
                              {restaurant.chineseName}
                            </span>
                          )}
                        </h2>
                        <p className="text-xs sm:text-sm text-amber-300 font-semibold mt-1">
                          ★ {restaurant.rating} ({restaurant.reviewCount} reviews) ·{' '}
                          {restaurant.priceRange} · {restaurant.cuisine}
                        </p>
                      </div>

                      <div className="space-y-1.5 pt-3 border-t border-white/10 text-xs sm:text-sm text-rose-100">
                        <div>
                          <strong>🗓️ When:</strong> {DINNER_SCHEDULE.dateLabel} ·{' '}
                          {DINNER_SCHEDULE.timeLabel}
                        </div>
                        <div>
                          <strong>📍 Address:</strong> {restaurant.address}
                        </div>
                        <div>
                          <strong>🕒 Hours:</strong> {restaurant.hours}
                        </div>
                        <div>
                          <strong>📞 Phone:</strong> {restaurant.phone}
                        </div>
                        <div className="pt-2 flex flex-nowrap items-stretch gap-1.5 sm:gap-2">
                          <a
                            href={restaurant.directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary btn-sm inline-flex min-w-0 flex-1 sm:flex-none items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-[11px] sm:text-xs leading-4 whitespace-nowrap"
                          >
                            <span className="truncate">Open in Google Maps</span>
                            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          </a>

                          <AddToCalendarMenu
                            restaurant={restaurant}
                            comment={comment}
                            guestName={confirmedName}
                            className="w-full min-w-0 flex-1 sm:w-auto sm:flex-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-white/15 min-h-[280px] h-full bg-black">
                      <iframe
                        title={`Confirmed Dinner Location: ${restaurant.name}`}
                        src={restaurant.mapEmbedUrl}
                        width="100%"
                        height="100%"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        className="block w-full h-full min-h-[280px] border-0 pointer-events-auto"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-rose-400/25 p-4 sm:p-5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
                      <span className="flex items-center gap-1.5">
                        <UtensilsCrossed className="w-3.5 h-3.5" /> Your Message for Yong Zi Ren
                      </span>
                      <span>From: {confirmedName}</span>
                    </div>
                    {comment.trim().length > 0 ? (
                      <blockquote className="text-base sm:text-xl font-semibold text-white italic">
                        “{comment}”
                      </blockquote>
                    ) : (
                      <p className="text-sm sm:text-base text-rose-200/70 italic">
                        No message this time, just the dinner pick 😊
                      </p>
                    )}
                  </div>
                </div>

                {/* Right half: squishy mochi calico cat cheering for the exam */}
                <CheerFatCat restaurantName={restaurant.name} />
              </div>
            ) : (
              <div className="p-3.5 sm:p-6 flex-1 flex flex-col">
                <WipScene guestName={confirmedName} />
              </div>
            )}
          </div>

          {/* Bottom Scene-Selector Carousel */}
          <nav
            aria-label="Choose a story scene"
            className="border-t border-white/10 bg-[var(--surface-deep)]/90 px-3.5 sm:px-6 py-2.5 shrink-0"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-200/80">
              <span>📖 Storyboard Scenes ({sceneIndex + 1} of {totalScenes})</span>
              <span className="hidden sm:inline text-rose-200/60">
                Use ← → buttons or pick a chapter below
              </span>
            </div>

            <div
              ref={carouselTrackRef}
              className="storyboard-carousel flex items-stretch gap-2.5 overflow-x-auto pb-1"
            >
              {STORYBOARD_SCENES.map((scene, idx) => {
                const isActive = idx === sceneIndex;
                return (
                  <button
                    type="button"
                    key={scene.id}
                    data-scene-id={scene.id}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => onSelectScene(idx)}
                    className={`min-w-[200px] sm:min-w-[235px] min-h-[54px] shrink-0 text-left rounded-2xl px-3.5 py-2.5 transition-all cursor-pointer touch-manipulation relative overflow-hidden flex flex-col justify-center ${
                      isActive
                        ? 'bg-gradient-to-r from-rose-500/25 via-amber-400/15 to-purple-500/20 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.22)]'
                        : 'bg-white/5 hover:bg-white/10 border-2 border-white/10 hover:border-rose-300/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
                        <span aria-hidden="true">{scene.badge}</span>
                        <span>{scene.chapter}</span>
                      </span>
                      {isActive && (
                        <span className="rounded-full bg-amber-300 text-[#231728] px-2 py-0.2 text-[10px] font-black uppercase tracking-wider">
                          Active
                        </span>
                      )}
                    </div>
                    <span className="text-xs sm:text-sm font-extrabold text-white truncate leading-snug">
                      {scene.title}
                    </span>
                    <span className="text-[11px] text-rose-200/70 truncate mt-0.5">
                      {scene.subtitle}
                    </span>

                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-amber-300"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        <button
          type="button"
          data-testid="storyboard-next"
          onClick={handleNext}
          aria-label={`Next scene: ${nextScene.title}`}
          className="hidden md:inline-flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-full bg-[var(--surface-card)]/95 hover:bg-rose-500/25 border-2 border-rose-400/45 hover:border-amber-300 text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-all cursor-pointer touch-manipulation focus-visible:outline-3 focus-visible:outline-amber-300 focus-visible:outline-offset-2"
        >
          <ChevronRight className="w-6 h-6 text-amber-200" />
        </button>
      </div>
    </section>
  );
}
