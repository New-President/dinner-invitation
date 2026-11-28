'use client';

import React, { useState } from 'react';
import type { StorySceneContext } from '@/lib/storyboard';
import { MiniCharacterSvg, GuestCharacterSvg } from './MiniCompanion';
import { MochiCatSvg } from './CheerFatCat';

export interface StoryBeat {
  readonly id: string;
  readonly label: string;
  readonly speaker: string;
  readonly speakerColor: string;
  readonly miniExpression: 'happy-walk' | 'casual-eating' | 'anxious-peek' | 'surprised-drag';
  readonly miniFacing: 'left' | 'right';
  readonly guestFacing: 'left' | 'right';
  readonly catAction: 'cheer' | 'wink' | 'big-jump' | 'star-eyes' | 'pom-shake';
  readonly catBeat: boolean;
  readonly speechBubble: string;
}

function buildStoryBeats(context: StorySceneContext): readonly StoryBeat[] {
  return [
    {
      id: 'step-out',
      label: 'Step Out',
      speaker: 'Yong Zi Ren',
      speakerColor: '#22d3ee',
      miniExpression: 'happy-walk',
      miniFacing: 'right',
      guestFacing: 'left',
      catAction: 'wink',
      catBeat: false,
      speechBubble: `“That meal at ${context.restaurant.name} was top tier! Ready for a breezy stroll?” 🌙`,
    },
    {
      id: 'cat-cameo',
      label: 'Cat Cameo',
      speaker: 'Cheer Cat 🐾',
      speakerColor: '#fbbf24',
      miniExpression: 'happy-walk',
      miniFacing: 'right',
      guestFacing: 'left',
      catAction: 'star-eyes',
      catBeat: true,
      speechBubble: '“MEOW!! Did somebody mention dessert?! Look at my starry eyes! 🐾🍨”',
    },
    {
      id: 'next-stop',
      label: 'Next Stop',
      speaker: context.confirmedName,
      speakerColor: '#f472b6',
      miniExpression: 'happy-walk',
      miniFacing: 'right',
      guestFacing: 'left',
      catAction: 'cheer',
      catBeat: true,
      speechBubble: `“Lead the way around ${context.restaurant.areaName}! Dessert quest unlocked! 🎉”`,
    },
  ];
}

export interface AfterDinnerSceneProps {
  readonly context: StorySceneContext;
}

export function AfterDinnerScene({ context }: AfterDinnerSceneProps): React.JSX.Element {
  const storyBeats = buildStoryBeats(context);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);

  const activeBeat = storyBeats[activeBeatIndex] ?? storyBeats[0];

  const handleNextBeat = () => {
    setActiveBeatIndex((prev) => (prev + 1) % storyBeats.length);
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center">
      <div className="w-full flex-1 rounded-3xl bg-gradient-to-b from-[#261834] via-[#1e1429] to-[#150e1d] border-2 border-purple-400/40 p-5 sm:p-8 flex flex-col items-center justify-between relative overflow-hidden min-h-[360px] sm:min-h-[420px] shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
          aria-hidden="true"
        >
          <circle cx="80" cy="60" r="1.6" fill="#fef08a" />
          <circle cx="160" cy="40" r="2" fill="#ffffff" />
          <circle cx="280" cy="80" r="1.5" fill="#fde047" />
          <circle cx="360" cy="50" r="1.8" fill="#ffffff" />
          <circle cx="480" cy="90" r="1.4" fill="#fde047" />
          <circle cx="560" cy="45" r="2" fill="#ffffff" />
          <circle cx="640" cy="75" r="1.5" fill="#fbcfe8" />
          <circle cx="120" cy="140" r="1.5" fill="#fde047" />
          <circle cx="240" cy="180" r="1.2" fill="#ffffff" />
          <circle cx="420" cy="160" r="1.6" fill="#ffffff" />
          <circle cx="600" cy="150" r="1.4" fill="#fde047" />
          <circle cx="740" cy="120" r="1.8" fill="#ffffff" />
          <path
            d="M 710 44 A 18 18 0 1 0 726 74 A 14 14 0 1 1 710 44 Z"
            fill="#fef08a"
            opacity="0.95"
          />
        </svg>

        <div
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-96 h-56 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-xl mx-auto mb-2">
          <div className="bg-white text-[#231728] rounded-3xl px-5 py-3 shadow-xl border-2 border-amber-400 max-w-xl text-center relative">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <span
                style={{ backgroundColor: activeBeat.speakerColor }}
                className="w-2 h-2 rounded-full shadow-[0_0_6px_currentColor]"
                aria-hidden="true"
              />
              <span
                style={{ color: activeBeat.speakerColor }}
                className="text-[11px] font-extrabold uppercase tracking-wider"
              >
                {activeBeat.speaker}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-extrabold text-[#231728]">
              {activeBeat.speechBubble}
            </p>
            <div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[8px] border-x-transparent border-t-[8px] border-t-white"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="relative z-10 w-full flex-1 flex flex-col justify-end items-center my-3">
          <div className="w-full flex items-end justify-center gap-5 sm:gap-10 relative pt-4 pb-2">
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-bold text-cyan-300 mb-1 drop-shadow">
                Zi Ren
              </span>
              <MiniCharacterSvg
                expression={activeBeat.miniExpression}
                pose={activeBeat.id === 'cat-cameo' ? 'stand' : 'walk'}
                facing={activeBeat.miniFacing}
                width={96}
                height={116}
                className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
              />
            </div>

            <div className="flex flex-col items-center z-20">
              <span className="text-[11px] font-extrabold text-amber-300 mb-1 drop-shadow">
                Cheer Cat 🐾
              </span>
              <div className="w-40 sm:w-52 h-36 sm:h-48 flex items-center justify-center">
                <MochiCatSvg
                  action={activeBeat.catAction}
                  beat={activeBeat.catBeat}
                  className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[11px] font-bold text-pink-300 mb-1 drop-shadow">
                {context.confirmedName}
              </span>
              <GuestCharacterSvg
                pose={activeBeat.id === 'cat-cameo' ? 'stand' : 'walk'}
                facing={activeBeat.guestFacing}
                width={96}
                height={116}
                className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>

          <div className="w-full max-w-2xl h-3 rounded-full bg-gradient-to-r from-purple-800/40 via-amber-400/30 to-purple-800/40 border-t border-white/20 shadow-[0_0_16px_rgba(251,191,36,0.2)] mt-1" />
        </div>

        <div className="relative z-10 w-full max-w-2xl pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <p className="text-xs text-rose-200/80 font-medium truncate">
            Beat {activeBeatIndex + 1} of {storyBeats.length} · {activeBeat.label}
          </p>

          <button
            type="button"
            onClick={handleNextBeat}
            className="btn-primary btn-sm inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full cursor-pointer touch-manipulation shadow-md"
          >
            <span className="text-xs font-bold">Next Beat →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
