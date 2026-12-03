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

/** How the assistant writes. Learners fill these parts in lesson 12. */
export const RULES: DraftPart = {
  id: 'rules',
  name: { en: 'Rules', bn: 'নিয়ম' },
  fields: [
    {
      id: 'language',
      icon: 'translate',
      name: { en: 'Language', bn: 'ভাষা' },
      start: { en: 'Write in Bangla, unless I ask for English.', bn: 'বাংলায় লেখো, ইংরেজি চাইলে ইংরেজিতে।' },
    },
    {
      id: 'style',
      icon: 'words',
      name: { en: 'Style', bn: 'ধরন' },
      start: {
        en: 'Use simple, polite words. Stay under 100 words.',
        bn: 'সহজ ও ভদ্র ভাষায়, ১০০ শব্দের মধ্যে লেখো।',
      },
    },
    {
      id: 'never',
      icon: 'lock',
      name: { en: 'Never', bn: 'কখনো নয়' },
      start: {
        en: 'Never invent a fact. If one is missing, write [blank].',
        bn: 'তথ্য বানিয়ে লিখবে না। তথ্য না থাকলে [ফাঁকা] লেখো।',
      },
    },
  ],
};

/** What each paper looks like. */
export const FORMAT: DraftPart = {
  id: 'format',
  name: { en: 'Format', bn: 'ছক' },
  labelled: true,
  fields: [
    {
      id: 'notice',
      icon: 'notice',
      name: { en: 'Notice', bn: 'নোটিশ' },
      start: {
        en: 'Memo number and date, subject, message, post of the signer, office name',
        bn: 'স্মারক নম্বর ও তারিখ, বিষয়, মূল কথা, স্বাক্ষরকারীর পদ, অফিসের নাম',
      },
    },
    {
      id: 'reply',
      icon: 'reply',
      name: { en: 'Reply', bn: 'জবাব' },
      start: {
        en: 'Memo number and date, subject, the answer first, post of the signer',
        bn: 'স্মারক নম্বর ও তারিখ, বিষয়, শুরুতেই উত্তর, স্বাক্ষরকারীর পদ',
      },
    },
    {
      id: 'minutes',
      icon: 'list',
      name: { en: 'Minutes', bn: 'কার্যবিবরণী' },
      start: {
        en: 'Date, people present, numbered decisions, who does each one and by when',
        bn: 'তারিখ, উপস্থিতি, নম্বরসহ সিদ্ধান্ত, কে করবেন ও কবের মধ্যে',
      },
    },
  ],
};

/** Facts about the learner's office. */
export const INFO: DraftPart = {
  id: 'info',
  name: { en: 'Office information', bn: 'অফিসের তথ্য' },
  labelled: true,
  fields: [
    {
      id: 'office',
      icon: 'home',
      name: { en: 'Office', bn: 'অফিস' },
      hint: { en: 'Shapla Union Parishad', bn: 'শাপলা ইউনিয়ন পরিষদ' },
    },
    {
      id: 'hours',
      icon: 'invite',
      name: { en: 'Opening hours', bn: 'খোলার সময়' },
      hint: { en: 'Sunday to Thursday, 9 am to 5 pm', bn: 'রবি থেকে বৃহস্পতি, সকাল ৯টা থেকে বিকেল ৫টা' },
    },
    {
      id: 'services',
      icon: 'money',
      name: { en: 'Services and fees', bn: 'সেবা ও ফি' },
      hint: { en: 'Birth registration at age 2: 25 taka', bn: '২ বছর বয়সে জন্ম নিবন্ধন: ২৫ টাকা' },
    },
    {
      id: 'signer',
      icon: 'person',
      name: { en: 'Post of the signer', bn: 'স্বাক্ষরকারীর পদ' },
      hint: { en: 'Administrative Officer', bn: 'প্রশাসনিক কর্মকর্তা' },
    },
  ],
};

export const PROJECT_NAME: Bi = { en: 'Office Helper', bn: 'অফিস সহকারী' };

/** The file that holds the office information, in every tool. */
export const INFO_FILE = 'office-information.txt';

interface DraftState {
  /** What the learner typed, by field id. */
  typed: Record<string, string>;
  write: (id: string, text: string) => void;
  reset: () => void;
}

/** The project a learner prepares in lesson 12 and sets up in lessons 13 to 15. It stays in this browser. */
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

/** Reads the project: one field as it stands, or a whole part ready to copy. */
export function useDraftText() {
  const { pick } = useT();
  const typed = useDraft((s) => s.typed);
  const field = (f: DraftField) => typed[f.id] ?? (f.start ? pick(f.start) : '');
  const part = ({ fields, labelled }: DraftPart) =>
    fields
      .filter((f) => field(f).trim())
      .map((f) => (labelled ? `${pick(f.name)}: ` : '') + field(f).trim())
      .join('\n');
  /** Rules and format together, as they go into the tool. */
  const instructions = [
    ...[RULES, FORMAT].map((p) => `${pick(p.name)}\n${part(p)}`),
    pick({
      en: `Facts about our office are in ${INFO_FILE}. Read it before you write.`,
      bn: `অফিসের তথ্য ${INFO_FILE} ফাইলে আছে। লেখার আগে সেটি পড়ো।`,
    }),
  ].join('\n\n');
  return { field, part, instructions };
}
