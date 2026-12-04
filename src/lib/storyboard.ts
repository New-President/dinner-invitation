import type { RegionId, RegionMeta, Restaurant } from './restaurants';

export type StorySceneId = 'dinner-confirmed' | 'after-dinner-stroll';

export interface StoryStageConfig {
  readonly sceneId: StorySceneId;
  readonly mode: 'dinner-table' | 'hidden';
}

export interface StorySceneMeta {
  readonly id: StorySceneId;
  readonly chapter: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly stage: StoryStageConfig;
}

export interface StorySceneContext {
  readonly region: RegionId;
  readonly regionMeta: RegionMeta;
  readonly restaurant: Restaurant;
  readonly comment: string;
  readonly confirmedName: string;
  readonly wasDelivered: boolean;
  readonly timestampSGT: string;
  readonly manualEmailHref: string;
}

export const STORYBOARD_SCENES: readonly StorySceneMeta[] = [
  { id: 'dinner-confirmed', chapter: 'Scene 01', shortLabel: 'Dinner Set', title: 'Dinner Is Set!', subtitle: 'Confirmed spot & exam cheer', badge: '🍽️', stage: { sceneId: 'dinner-confirmed', mode: 'dinner-table' } },
  { id: 'after-dinner-stroll', chapter: 'Scene 02', shortLabel: 'WIP', title: 'WIP', subtitle: 'Coming soon', badge: '🚧', stage: { sceneId: 'after-dinner-stroll', mode: 'hidden' } },
];

export function stepStorySceneIndex(current: number, delta: -1 | 1, total: number): number {
  return total <= 0 ? 0 : (((current + delta) % total) + total) % total;
}

export function resolveStoryDirection(fromIndex: number, toIndex: number): 'forward' | 'backward' {
  return toIndex >= fromIndex ? 'forward' : 'backward';
}
