import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useT, type Bi } from '../i18n';
import type { IconId } from './art';

export interface DraftField {
  id: string;
  icon: IconId;
  name: Bi;
  /** Text to begin with. Facts have none, so nobody copies an invented one. */
  start?: Bi;
  /** An example, shown while the field is empty. */
  hint?: Bi;
}

export interface DraftPart {
  id: string;
  name: Bi;
  /** Writes the field's name before its text. */
  labelled?: boolean;
  fields: DraftField[];
}

export const NAME: DraftField = {
  id: 'name',
  icon: 'person',
  name: { en: 'Name of your assistant', bn: 'সহকারীর নাম' },
  start: { en: 'Letter Helper', bn: 'চিঠি সহকারী' },
};

/** Lesson 11 */
export const RULES: DraftPart = {
  id: 'rules',
  name: { en: 'Rules', bn: 'নিয়ম' },
  fields: [
    {
      id: 'job',
      icon: 'person',
      name: { en: 'Its job', bn: 'কাজ' },
      start: {
        en: 'You write notices and emails for our office.',
        bn: 'তুমি আমাদের অফিসের নোটিশ ও ইমেইল লেখো।',
      },
    },
    {
      id: 'style',
      icon: 'words',
      name: { en: 'Its style', bn: 'ভাষা' },
      start: {
        en: 'Use simple, polite words. Stay under 100 words.',
        bn: 'সহজ ও ভদ্র ভাষায়, ১০০ শব্দের মধ্যে লেখো।',
      },
    },
    {
      id: 'always',
      icon: 'check',
      name: { en: 'Always', bn: 'সব সময়' },
      start: {
        en: 'Ask me if a date or name is missing.',
        bn: 'তারিখ বা নাম না থাকলে আমাকে জিজ্ঞেস করো।',
      },
    },
    {
      id: 'never',
      icon: 'lock',
      name: { en: 'Never', bn: 'কখনো নয়' },
      start: { en: 'Never invent facts, names or rules.', bn: 'কখনো তথ্য, নাম বা নিয়ম বানিয়ে লিখো না।' },
    },
  ],
};

/** Lesson 12 */
export const FACTS: DraftPart = {
  id: 'facts',
  name: { en: 'Facts', bn: 'তথ্য' },
  labelled: true,
  fields: [
    {
      id: 'hours',
      icon: 'invite',
      name: { en: 'Opening hours', bn: 'খোলার সময়' },
      hint: { en: 'Sunday to Thursday, 9 am to 5 pm', bn: 'রবি থেকে বৃহস্পতি, সকাল ৯টা থেকে বিকেল ৫টা' },
    },
    {
      id: 'services',
      icon: 'list',
      name: { en: 'What we do', bn: 'আমাদের সেবা' },
      hint: { en: 'Lend books, run reading classes', bn: 'বই ধার দেওয়া, পাঠচক্র চালানো' },
    },
    {
      id: 'prices',
      icon: 'money',
      name: { en: 'Prices', bn: 'ফি' },
      hint: { en: 'Late books: 5 taka a day', bn: 'দেরিতে বই ফেরত: দিনে ৫ টাকা' },
    },
    {
      id: 'checked',
      icon: 'check',
      name: { en: 'Last checked', bn: 'শেষ যাচাই' },
      hint: { en: 'Today’s date', bn: 'আজকের তারিখ' },
    },
  ],
};

/** Lesson 13 */
export const TASK: DraftPart = {
  id: 'task',
  name: { en: 'Task', bn: 'কাজের ধাপ' },
  fields: [
    {
      id: 'when',
      icon: 'bolt',
      name: { en: 'When', bn: 'কখন' },
      start: { en: 'When I give you notes from a meeting:', bn: 'আমি সভার নোট দিলে:' },
    },
    {
      id: 'read',
      icon: 'report',
      name: { en: 'Read', bn: 'পড়ো' },
      start: { en: 'Read only those notes and my calendar.', bn: 'শুধু সেই নোট ও আমার ক্যালেন্ডার পড়ো।' },
    },
    {
      id: 'make',
      icon: 'pen',
      name: { en: 'Make', bn: 'বানাও' },
      start: { en: 'Draft an email to the team.', bn: 'দলের জন্য একটি ইমেইলের খসড়া লেখো।' },
    },
    {
      id: 'stop',
      icon: 'lock',
      name: { en: 'Stop', bn: 'থামো' },
      start: {
        en: 'Show me the draft. Do not send it until I say yes.',
        bn: 'আমাকে খসড়া দেখাও। আমি হ্যাঁ না বলা পর্যন্ত পাঠাবে না।',
      },
    },
  ],
};

/** Lesson 14 */
export const CARE: DraftPart = {
  id: 'care',
  name: { en: 'Care', bn: 'দেখাশোনা' },
  labelled: true,
  fields: [
    {
      id: 'owner',
      icon: 'person',
      name: { en: 'Who looks after it', bn: 'কে দেখাশোনা করেন' },
      hint: { en: 'A job title, such as office manager', bn: 'পদের নাম, যেমন অফিস ব্যবস্থাপক' },
    },
    {
      id: 'next',
      icon: 'invite',
      name: { en: 'Next check', bn: 'পরের যাচাই' },
      hint: { en: 'A date next month', bn: 'আগামী মাসের একটি তারিখ' },
    },
  ],
};

interface DraftState {
  /** What the learner typed, by field id. */
  typed: Record<string, string>;
  write: (id: string, text: string) => void;
  reset: () => void;
}

/** The assistant a learner builds in lessons 11 to 14. It stays in this browser. */
export const useDraft = create<DraftState>()(
  persist(
    (set) => ({
      typed: {},
      write: (id, text) => set((s) => ({ typed: { ...s.typed, [id]: text } })),
      reset: () => set({ typed: {} }),
    }),
    { name: 'ai-office-assistant', version: 1, storage: createJSONStorage(() => localStorage) },
  ),
);

/** Reads the assistant: one field as it stands, or a whole part ready to copy. */
export function useDraftText() {
  const { pick } = useT();
  const typed = useDraft((s) => s.typed);
  const field = (f: DraftField) => typed[f.id] ?? (f.start ? pick(f.start) : '');
  const part = ({ fields, labelled }: DraftPart) =>
    fields
      .filter((f) => field(f).trim())
      .map((f) => (labelled ? `${pick(f.name)}: ` : '') + field(f).trim())
      .join('\n');
  return { field, part };
}
