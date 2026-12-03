import type { Bi } from '../i18n';
import { aiBasics } from './ai-basics';
import { assistant } from './assistant';
import { betterAnswers } from './better-answers';
import { clearPrompt } from './clear-prompt';
import { excel } from './excel';
import { letters } from './letters';
import { minutes } from './minutes';
import { posters } from './posters';
import { staySafe } from './stay-safe';
import type { OfficeGroupId, OfficeLesson } from './types';
import { whichTool } from './which-tool';

export const OFFICE_GROUPS: { id: OfficeGroupId; title: Bi }[] = [
  { id: 'start', title: { en: 'Start here', bn: 'এখান থেকে শুরু' } },
  { id: 'prompting', title: { en: 'Prompting', bn: 'প্রম্পট লেখা' } },
  { id: 'daily', title: { en: 'Daily work', bn: 'প্রতিদিনের কাজ' } },
  { id: 'create', title: { en: 'Create more', bn: 'আরও তৈরি করুন' } },
];

export const OFFICE_LESSONS: OfficeLesson[] = [
  {
    id: 'what-ai-can-do',
    n: 1,
    group: 'start',
    minutes: 8,
    title: { en: "What AI can and can't do", bn: 'এআই কী পারে, কী পারে না' },
    short: { en: 'AI basics', bn: 'এআই পরিচিতি' },
    summary: {
      en: 'Watch rough notes become a letter, then sort office tasks.',
      bn: 'খসড়া নোট থেকে চিঠি হতে দেখুন, তারপর অফিসের কাজগুলো ভাগ করুন।',
    },
    content: aiBasics,
  },
  {
    id: 'which-tool',
    n: 2,
    group: 'start',
    minutes: 5,
    title: { en: 'Which tool for which job', bn: 'কোন কাজে কোন টুল' },
    short: { en: 'Choose a tool', bn: 'টুল বাছাই' },
    summary: {
      en: 'Pick a job and see which AI tool suits it.',
      bn: 'একটি কাজ বাছুন এবং দেখুন কোন এআই টুল মানানসই।',
    },
    content: whichTool,
  },
  {
    id: 'use-ai-safely',
    n: 3,
    group: 'start',
    minutes: 8,
    title: { en: 'Use AI safely', bn: 'নিরাপদে এআই ব্যবহার' },
    short: { en: 'Stay safe', bn: 'নিরাপত্তা' },
    summary: {
      en: 'Remove private details from a message and spot a fake call.',
      bn: 'বার্তা থেকে ব্যক্তিগত তথ্য সরান এবং ভুয়া ফোনকল চিনুন।',
    },
    content: staySafe,
  },
  {
    id: 'clear-prompt',
    n: 4,
    group: 'prompting',
    minutes: 8,
    title: { en: 'Write a clear prompt', bn: 'স্পষ্ট প্রম্পট লিখুন' },
    short: { en: 'Clear prompt', bn: 'স্পষ্ট প্রম্পট' },
    summary: {
      en: 'Add four simple parts to your request and watch the answer improve.',
      bn: 'আপনার অনুরোধে চারটি সহজ অংশ যোগ করুন এবং উত্তর ভালো হতে দেখুন।',
    },
    content: clearPrompt,
  },
  {
    id: 'improve-the-answer',
    n: 5,
    group: 'prompting',
    minutes: 6,
    title: { en: 'Improve the answer', bn: 'উত্তর আরও ভালো করুন' },
    short: { en: 'Better answers', bn: 'ভালো উত্তর' },
    summary: {
      en: 'Ask for shorter, more formal or a table, and see the draft change.',
      bn: 'ছোট, আনুষ্ঠানিক বা টেবিল আকারে চান এবং খসড়া বদলাতে দেখুন।',
    },
    content: betterAnswers,
  },
  {
    id: 'letters-and-emails',
    n: 6,
    group: 'daily',
    minutes: 8,
    title: { en: 'Letters and emails', bn: 'চিঠি ও ইমেইল' },
    short: { en: 'Letters', bn: 'চিঠি' },
    summary: {
      en: 'Write a notice, a complaint reply or a request.',
      bn: 'নোটিশ, অভিযোগের উত্তর বা অনুরোধপত্র লিখুন।',
    },
    content: letters,
  },
  {
    id: 'reports-and-minutes',
    n: 7,
    group: 'daily',
    minutes: 10,
    title: { en: 'Reports and minutes', bn: 'প্রতিবেদন ও সভার কার্যবিবরণী' },
    short: { en: 'Reports', bn: 'প্রতিবেদন' },
    summary: {
      en: 'Turn notes into meeting minutes and find the mistakes AI made.',
      bn: 'নোট থেকে কার্যবিবরণী বানান এবং এআই-এর ভুলগুলো খুঁজুন।',
    },
    content: minutes,
  },
  {
    id: 'excel-and-translation',
    n: 8,
    group: 'daily',
    minutes: 8,
    title: { en: 'Excel and translation', bn: 'এক্সেল ও অনুবাদ' },
    short: { en: 'Excel', bn: 'এক্সেল' },
    summary: {
      en: 'Describe a formula in plain words, then check a translation.',
      bn: 'সহজ কথায় সূত্র বর্ণনা করুন, তারপর একটি অনুবাদ যাচাই করুন।',
    },
    content: excel,
  },
  {
    id: 'posters-video-voice',
    n: 9,
    group: 'create',
    minutes: 8,
    title: { en: 'Posters, video and voice', bn: 'পোস্টার, ভিডিও ও কণ্ঠ' },
    short: { en: 'Posters', bn: 'পোস্টার' },
    summary: {
      en: 'Describe a poster, and learn when to say something is AI-made.',
      bn: 'পোস্টারের বর্ণনা দিন এবং জানুন কখন বলতে হবে যে এটি এআই দিয়ে তৈরি।',
    },
    content: posters,
  },
  {
    id: 'your-own-assistant',
    n: 10,
    group: 'create',
    minutes: 10,
    title: { en: 'Make your own assistant', bn: 'নিজের সহকারী বানান' },
    short: { en: 'Assistant', bn: 'সহকারী' },
    summary: {
      en: 'Save your instructions once, so AI writes letters your way.',
      bn: 'নির্দেশনা একবার সংরক্ষণ করুন, যাতে এআই আপনার মতো করে চিঠি লেখে।',
    },
    content: assistant,
  },
];
