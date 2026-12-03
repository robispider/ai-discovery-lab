import type { OfficeContent } from '../types';
import { DoItForReal, Practice, Remember, WhereToAsk } from './slides';
import { ANTIGRAVITY, CHATGPT, CLAUDE, type Tool } from './tools';

/** Lessons 13 to 15: the same project, set up in one tool. */
const setUp = (tool: Tool): OfficeContent => ({
  guideTitle: { en: 'Good to know', bn: 'জেনে রাখুন' },
  guide: tool.guide,
  slides: {
    problem: {
      brief: {
        en: 'Send the same request from two places and compare the notices.',
        bn: 'দুই জায়গা থেকে একই অনুরোধ পাঠান এবং নোটিশ মিলিয়ে দেখুন।',
      },
      View: () => <WhereToAsk tool={tool} />,
    },
    see: {
      brief: {
        en: 'Set up the assistant on the practice screen. Press the marked button each time.',
        bn: 'অনুশীলনের পর্দায় সহকারী সাজান। প্রতিবার চিহ্ন দেওয়া বোতামে চাপুন।',
      },
      View: () => <Practice tool={tool} guided />,
    },
    try: {
      brief: {
        en: 'Now do it again without the marks.',
        bn: 'এবার চিহ্ন ছাড়া আবার করুন।',
      },
      View: () => <Practice tool={tool} />,
    },
    use: {
      brief: {
        en: `Open ${tool.name} and set up your own project, step by step.`,
        bn: `${tool.name} খুলুন এবং ধাপে ধাপে নিজের Project সাজান।`,
      },
      View: () => <DoItForReal tool={tool} />,
    },
    remember: {
      brief: {
        en: 'What is each one for? Say it, then tap to check.',
        bn: 'কোনটি কী কাজে লাগে? বলুন, তারপর চাপ দিয়ে মিলিয়ে নিন।',
      },
      View: () => <Remember tool={tool} />,
    },
  },
});

export const chatgpt = setUp(CHATGPT);
export const claude = setUp(CLAUDE);
export const antigravity = setUp(ANTIGRAVITY);
