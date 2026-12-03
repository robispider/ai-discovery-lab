import type { ComponentType } from 'react';
import type { Bi } from '../i18n';

export type OfficeGroupId = 'start' | 'prompting' | 'daily' | 'assistant' | 'work';

/** The five slides of every office lesson, always in this order. */
export const SLIDES = ['problem', 'see', 'try', 'use', 'remember'] as const;
export type SlideId = (typeof SLIDES)[number];

export interface GuideItem {
  /** Optional stable id so slides can highlight and open this term in the side panel. */
  id?: string;
  term: Bi;
  text: Bi;
  /** Optional interactive visual demo shown in the side panel when this term is selected. */
  Demo?: ComponentType;
}

export interface OfficePromptExample {
  id: string;
  title: Bi;
  prompt: Bi;
  check: Bi;
  cheatSheet: { template: Bi; review: Bi };
}

export interface OfficeContent {
  guideTitle?: Bi;
  promptExamples?: readonly OfficePromptExample[];
  /** A few terms to keep in view beside every slide. */
  guide: GuideItem[];
  /** Optional full-stage interactive screen for this lesson (e.g. process animation or style guide). */
  fullFlow?: {
    /** Optional short badge glyph shown on the cycle button and panel CTA (defaults to ▶). */
    badge?: string;
    label: Bi;
    title: Bi;
    /** Optional short subtitle shown under the title in the right-hand panel CTA. */
    subtitle?: Bi;
    brief: Bi;
    View: ComponentType;
  };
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
