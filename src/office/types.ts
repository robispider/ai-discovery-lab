import type { ComponentType } from 'react';
import type { Bi } from '../i18n';

export type OfficeGroupId = 'start' | 'prompting' | 'daily' | 'create';

/** The five slides of every office lesson, always in this order. */
export const SLIDES = ['problem', 'see', 'try', 'use', 'remember'] as const;
export type SlideId = (typeof SLIDES)[number];

export interface OfficeContent {
  guideTitle?: Bi;
  /** A few terms to keep in view beside every slide. */
  guide: { term: Bi; text: Bi }[];
  /** `brief` is the one line above the slide that says what to do. */
  slides: Record<SlideId, { brief: Bi; View: ComponentType }>;
}

export interface OfficeLesson {
  /** Used in the URL (for example, #/office/clear-prompt) and in saved progress. */
  id: string;
  n: number;
  group: OfficeGroupId;
  title: Bi;
  /** Short name for the lesson strip. */
  short: Bi;
  /** One sentence: what the learner does. */
  summary: Bi;
  minutes: number;
  content: OfficeContent;
}
