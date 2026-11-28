'use client';

import React, { useEffect, useState } from 'react';
import { GuestCharacterSvg, MiniCharacterSvg } from './MiniCompanion';
import { MochiCatSvg } from './CheerFatCat';

const BEAT_MS = 520;
const MAX_NAME_LENGTH = 16;

/** Scene canvas, in SVG units. Everyone stands on GROUND_Y. */
const SCENE_W = 640;
const SCENE_H = 456;
const GROUND_Y = 398;

/** The character sprites are drawn on a 76×92 canvas with their feet at y = 90. */
const SPRITE_W = 76;
const SPRITE_H = 92;
const SPRITE_FEET_Y = 90;
const SPRITE_SCALE = 2;

/** The cat is drawn on a 320×280 canvas with its feet at y = 258. */
const CAT_W = 320;
const CAT_H = 280;
const CAT_FEET_Y = 258;
const CAT_SCALE = 0.875;

const INK = '#1a1124';
const HAZARD = '#fbbf24';

/** A hard hat sized for the sprite canvas, sitting just above the eyebrows. */
function HardHat({ color, shade }: { readonly color: string; readonly shade: string }) {
  return (
    <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
      <path d="M20.5 16 C20.5 4 28 -1.5 38 -1.5 C48 -1.5 55.5 4 55.5 16 Z" fill={color} />
      <path d="M34 -1.2 Q38 -3.2 42 -1.2 L41.4 15 L34.6 15 Z" fill={shade} />
      <rect x="16" y="14.2" width="44" height="4.6" rx="2.3" fill={color} />
      <path d="M25 10 Q26.4 4.6 31 2.4" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

/** The cat's hard hat, drawn on the cat canvas and perched between the ears. */
function CatHardHat() {
  return (
    <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
      <path d="M118 80 C118 48 136 34 160 34 C184 34 202 48 202 80 Z" fill="#f8fafc" />
      <path d="M150 35 Q160 30 170 35 L168 78 L152 78 Z" fill="#e11d48" />
      <rect x="106" y="76" width="108" height="12" rx="6" fill="#f8fafc" />
    </g>
  );
}

function Gear({ cx, cy, r, color }: { readonly cx: number; readonly cy: number; readonly r: number; readonly color: string }) {
  return (
    <g transform={`translate(${cx} ${cy})`} opacity="0.55">
      <g className="motion-safe:animate-[spin_9s_linear_infinite] origin-center [transform-box:fill-box]">
        {[0, 45, 90, 135].map((angle) => (
          <rect key={angle} x={-r * 0.2} y={-r * 1.3} width={r * 0.4} height={r * 2.6} rx={r * 0.12} fill={color} transform={`rotate(${angle})`} />
        ))}
        <circle r={r} fill={color} />
        <circle r={r * 0.42} fill="#1e1429" />
      </g>
    </g>
  );
}

function TrafficCone({ x }: { readonly x: number }) {
  return (
    <g transform={`translate(${x} ${GROUND_Y})`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <path d="M-5 -62 L5 -62 L18 -6 L-18 -6 Z" fill="#f97316" />
      <path d="M-9.4 -43 L9.4 -43 L12.4 -30 L-12.4 -30 Z" fill="#fff7ed" />
      <rect x="-24" y="-8" width="48" height="9" rx="3" fill="#ea580c" />
    </g>
  );
}

function NameTag({ x, name, color }: { readonly x: number; readonly name: string; readonly color: string }) {
  return (
    <text x={x} y={SCENE_H - 6} textAnchor="middle" fontSize="19" fontWeight="800" fill={color}>
      {name.length > MAX_NAME_LENGTH ? `${name.slice(0, MAX_NAME_LENGTH - 1)}…` : name}
    </text>
  );
}

function Sprite({ x, children }: { readonly x: number; readonly children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${GROUND_Y - SPRITE_FEET_Y * SPRITE_SCALE}) scale(${SPRITE_SCALE})`}>
      {children}
    </g>
  );
}

interface WipSceneProps {
  readonly guestName: string;
}

/** Zi Ren, the cheer cat and the guest in hard hats around a "WIP" road-works sign. */
export function WipScene({ guestName }: WipSceneProps) {
  const [beat, setBeat] = useState<boolean>(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setBeat((b) => !b), BEAT_MS);
    return () => window.clearInterval(timer);
  }, []);

  const miniX = 40;
  const guestX = SCENE_W - miniX - SPRITE_W * SPRITE_SCALE;

  return (
    <div className="w-full flex-1 min-h-[300px] rounded-3xl bg-gradient-to-b from-[#261834] via-[#1e1429] to-[#150e1d] border-2 border-amber-400/45 p-2 sm:p-4 flex items-center justify-center overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
      <svg
        viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
        role="img"
        aria-label={`Work in progress: Zi Ren, the cheer cat and ${guestName} in hard hats around a WIP sign. Coming soon.`}
        className="w-full max-w-[800px] h-auto max-h-[62dvh]"
      >
        <defs>
          <pattern id="wip-stripes" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="32" height="32" fill={HAZARD} />
            <rect width="16" height="32" fill={INK} />
          </pattern>
          <radialGradient id="wip-glow">
            <stop offset="0%" stopColor={HAZARD} stopOpacity="0.45" />
            <stop offset="100%" stopColor={HAZARD} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Night sky: stars, gears and a warm glow behind the sign */}
        <ellipse cx={SCENE_W / 2} cy="150" rx="260" ry="150" fill="url(#wip-glow)" />
        <g fill="#fef9c3" className="motion-safe:animate-pulse">
          {[[34, 90], [150, 76], [112, 190], [58, 236], [500, 78], [610, 100], [586, 232], [522, 192]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y - 7} Q${x} ${y} ${x + 7} ${y} Q${x} ${y} ${x} ${y + 7} Q${x} ${y} ${x - 7} ${y} Q${x} ${y} ${x} ${y - 7} Z`} />
          ))}
        </g>
        <Gear cx={92} cy={132} r={24} color="#a78bfa" />
        <Gear cx={554} cy={142} r={30} color="#f472b6" />

        {/* Caution tape */}
        <g transform={`rotate(-2.5 ${SCENE_W / 2} 28)`}>
          <rect x="-20" y="16" width={SCENE_W + 40} height="28" fill={HAZARD} stroke={INK} strokeWidth="2" />
          <text x={SCENE_W / 2} y="37" textAnchor="middle" fontSize="19" fontWeight="900" letterSpacing="5" fill={INK}>
            ⚠ UNDER CONSTRUCTION ⚠
          </text>
        </g>

        {/* The WIP sign on two posts */}
        <g fill="#8d93a3" stroke={INK} strokeWidth="2">
          <rect x="206" y="180" width="14" height={GROUND_Y - 180} />
          <rect x="420" y="180" width="14" height={GROUND_Y - 180} />
        </g>
        <g>
          <rect x="166" y="64" width="308" height="140" rx="18" fill="url(#wip-stripes)" stroke={INK} strokeWidth="4" />
          <rect x="180" y="78" width="280" height="112" rx="10" fill={HAZARD} stroke={INK} strokeWidth="4" />
          <text x={SCENE_W / 2} y="152" textAnchor="middle" fontSize="82" fontWeight="900" letterSpacing="8" fill={INK}>
            WIP
          </text>
          <text x={SCENE_W / 2} y="179" textAnchor="middle" fontSize="19" fontWeight="900" letterSpacing="4" fill={INK}>
            COMING SOON
          </text>
        </g>
        {[170, 470].map((x, i) => (
          <g key={x} className="motion-safe:animate-pulse" style={{ animationDelay: `${i * -1}s` }}>
            <circle cx={x} cy="62" r="26" fill="url(#wip-glow)" />
            <circle cx={x} cy="62" r="11" fill="#fb923c" stroke={INK} strokeWidth="3" />
            <circle cx={x - 3} cy="59" r="3" fill="#ffffff" opacity="0.85" />
          </g>
        ))}

        {/* Hazard barrier the crew stands on */}
        <rect x="8" y={GROUND_Y} width={SCENE_W - 16} height="24" rx="8" fill="url(#wip-stripes)" stroke={INK} strokeWidth="3" />

        <TrafficCone x={36} />
        <TrafficCone x={SCENE_W - 36} />

        <Sprite x={miniX}>
          <MiniCharacterSvg expression="happy-walk" pose="stand" facing="right" width={SPRITE_W} height={SPRITE_H} className="overflow-visible" />
          <HardHat color="#22d3ee" shade="#0891b2" />
        </Sprite>

        <svg
          x={(SCENE_W - CAT_W * CAT_SCALE) / 2}
          y={GROUND_Y - CAT_FEET_Y * CAT_SCALE}
          width={CAT_W * CAT_SCALE}
          height={CAT_H * CAT_SCALE}
          viewBox={`0 0 ${CAT_W} ${CAT_H}`}
          className="overflow-visible"
        >
          <MochiCatSvg action="cheer" beat={beat} className="overflow-visible" headwear={<CatHardHat />} />
        </svg>

        <Sprite x={guestX}>
          <GuestCharacterSvg pose="stand" facing="left" width={SPRITE_W} height={SPRITE_H} className="overflow-visible" />
          <HardHat color="#f472b6" shade="#db2777" />
        </Sprite>

        <NameTag x={miniX + (SPRITE_W * SPRITE_SCALE) / 2} name="Zi Ren" color="#67e8f9" />
        <NameTag x={SCENE_W / 2} name="Cheer Cat 🐾" color="#fcd34d" />
        <NameTag x={guestX + (SPRITE_W * SPRITE_SCALE) / 2} name={guestName} color="#f9a8d4" />
      </svg>
    </div>
  );
}
