import type { Bi } from '../i18n';
import { aiBasics } from './ai-basics';
import { betterAnswers } from './better-answers';
import { circularNotice } from './circular-notice';
import { clearPrompt } from './clear-prompt';
import { excel } from './excel';
import { letters } from './letters';
import { minutes } from './minutes';
import { officeWork } from './office-work';
import { posters } from './posters';
import { prepare } from './prepare';
import { staySafe } from './stay-safe';
import { antigravity, chatgpt, claude } from './tools';
import type { OfficeGroupId, OfficeLesson } from './types';
import { whichTool } from './which-tool';
import { whyProject } from './why-project';

export const OFFICE_GROUPS: { id: OfficeGroupId; title: Bi }[] = [
  { id: 'start', title: { en: 'Start here', bn: 'এখান থেকে শুরু' } },
  { id: 'prompting', title: { en: 'Prompting', bn: 'প্রম্পট লেখা' } },
  { id: 'daily', title: { en: 'Daily work', bn: 'প্রতিদিনের কাজ' } },
  { id: 'assistant', title: { en: 'Plan your assistant', bn: 'সহকারী সাজান' } },
  { id: 'work', title: { en: 'Set it up and use it', bn: 'চালু করে কাজে লাগান' } },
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
      en: 'Pick a capability and check a real Citizen’s Charter answer.',
      bn: 'একটি সক্ষমতা বাছুন এবং বাস্তব সিটিজেন চার্টারের উত্তর যাচাই করুন।',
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
      en: 'Build a prompt with the right source, audience and response format.',
      bn: 'সঠিক উৎস, পাঠক ও উত্তরের কাঠামো দিয়ে প্রম্পট তৈরি করুন।',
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
    id: 'circular-to-notice',
    n: 9,
    group: 'daily',
    minutes: 10,
    title: { en: 'From circular to verified notice', bn: 'পরিপত্র থেকে যাচাই করা নোটিশ' },
    short: { en: 'Verified notice', bn: 'নোটিশ যাচাই' },
    summary: {
      en: 'Check a circular, a sample notice and a tracker before preparing a draft for approval.',
      bn: 'পরিপত্র, নমুনা নোটিশ ও ট্র্যাকার মিলিয়ে অনুমোদনের জন্য খসড়া বানান।',
    },
    content: circularNotice,
  },
  {
    id: 'posters-video-voice',
    n: 10,
    group: 'daily',
    minutes: 8,
    title: { en: 'Posters, video and voice', bn: 'পোস্টার, ভিডিও ও কণ্ঠ' },
    short: { en: 'Posters', bn: 'পোস্টার' },
    summary: {
      en: 'Describe a poster, mix visual styles, and learn when to say something is AI-made.',
      bn: 'পোস্টারের বর্ণনা দিন, ভিজ্যুয়াল স্টাইল মেশান এবং জানুন কখন বলতে হবে যে এটি এআই দিয়ে তৈরি।',
    },
    content: posters,
  },
  {
    id: 'why-a-project',
    n: 11,
    group: 'assistant',
    minutes: 8,
    title: { en: 'Why use a project?', bn: 'Project কেন দরকার?' },
    short: { en: 'Why a project', bn: 'Project কেন' },
    summary: {
      en: 'Ask in one line and get your office’s rules, format and facts.',
      bn: 'এক লাইনে বলুন, অফিসের নিয়ম, ছক ও তথ্যসহ কাজ পান।',
    },
    content: whyProject,
  },
  {
    id: 'prepare-your-project',
    n: 12,
    group: 'assistant',
    minutes: 10,
    title: { en: 'Prepare your project', bn: 'Project প্রস্তুত করুন' },
    short: { en: 'Prepare', bn: 'প্রস্তুতি' },
    summary: {
      en: 'Write the rules, format and information for your own office.',
      bn: 'নিজের অফিসের নিয়ম, ছক ও তথ্য লিখুন।',
    },
    content: prepare,
  },
  {
    id: 'set-up-chatgpt',
    n: 13,
    group: 'work',
    minutes: 10,
    title: { en: 'Set it up in ChatGPT', bn: 'ChatGPT-তে সাজান' },
    short: { en: 'ChatGPT', bn: 'ChatGPT' },
    summary: {
      en: 'Practise each step, then make your ChatGPT assistant.',
      bn: 'প্রতিটি ধাপ অনুশীলন করে ChatGPT সহকারী বানান।',
    },
    content: chatgpt,
  },
  {
    id: 'set-up-claude',
    n: 14,
    group: 'work',
    minutes: 10,
    title: { en: 'Set it up in Claude', bn: 'Claude-এ সাজান' },
    short: { en: 'Claude', bn: 'Claude' },
    summary: {
      en: 'Practise each step, then make your Claude assistant.',
      bn: 'প্রতিটি ধাপ অনুশীলন করে Claude সহকারী বানান।',
    },
    content: claude,
  },
  {
    id: 'set-up-antigravity',
    n: 15,
    group: 'work',
    minutes: 10,
    title: { en: 'Set it up in Antigravity', bn: 'Antigravity-তে সাজান' },
    short: { en: 'Antigravity', bn: 'Antigravity' },
    summary: {
      en: 'Give it a folder with your rules and office information.',
      bn: 'নিয়ম ও অফিসের তথ্যসহ একটি ফোল্ডার দিন।',
    },
    content: antigravity,
  },
  {
    id: 'give-it-office-work',
    n: 16,
    group: 'work',
    minutes: 8,
    title: { en: 'Give it office work', bn: 'অফিসের কাজ দিন' },
    short: { en: 'Office work', bn: 'অফিসের কাজ' },
    summary: {
      en: 'Get a notice, a reply and minutes, each from one line.',
      bn: 'এক লাইন করে বলে নোটিশ, জবাব ও কার্যবিবরণী পান।',
    },
    content: officeWork,
  },
];
