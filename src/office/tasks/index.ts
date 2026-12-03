import type { OfficeContent } from '../types';
import { AskFirst, HowFree, Remember, SentAlready, TaskWriter } from './slides';

const same = (name: string) => ({ en: name, bn: name });

/** Lesson 13: tasks and approval. The menus were checked on the makers' help pages in December 2026. */
export const tasks: OfficeContent = {
  guideTitle: { en: 'Where to connect email', bn: 'কোথায় ইমেইল যুক্ত করবেন' },
  guide: [
    { term: same('ChatGPT'), text: { en: 'Settings, Plugins', bn: 'Settings, তারপর Plugins' } },
    { term: same('Claude'), text: { en: 'The + button, Connectors', bn: '+ বোতাম, তারপর Connectors' } },
    { term: same('Gemini'), text: { en: 'Customize, Connectors', bn: 'Customize, তারপর Connectors' } },
    {
      term: { en: 'First', bn: 'আগে' },
      text: { en: 'Ask if your office allows it', bn: 'অফিসের অনুমতি আছে কি না জানুন' },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Your assistant can now send email. Ask it to tell the staff about a meeting.',
        bn: 'সহকারী এখন ইমেইল পাঠাতে পারে। তাকে সভার কথা কর্মীদের জানাতে বলুন।',
      },
      View: SentAlready,
    },
    see: {
      brief: {
        en: 'Send the same email with and without your approval.',
        bn: 'একই ইমেইল আপনার অনুমোদনসহ ও অনুমোদন ছাড়া পাঠিয়ে দেখুন।',
      },
      View: AskFirst,
    },
    try: {
      brief: {
        en: 'The assistant wants to help. Decide how much it may do alone.',
        bn: 'সহকারী সাহায্য করতে চায়। সে একা কতটুকু করবে, ঠিক করুন।',
      },
      View: HowFree,
    },
    use: {
      brief: {
        en: 'Write a task with a clear place to stop, then copy it.',
        bn: 'এমন একটি কাজ লিখুন যেখানে থামার জায়গা স্পষ্ট, তারপর কপি করুন।',
      },
      View: TaskWriter,
    },
    remember: {
      brief: {
        en: 'What does each word mean? Say it, then tap to check.',
        bn: 'প্রতিটি শব্দের মানে কী? বলুন, তারপর চাপ দিয়ে মিলিয়ে নিন।',
      },
      View: Remember,
    },
  },
};
