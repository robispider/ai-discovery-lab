import type { Bi } from '../i18n';
import type { IconId } from './art';

/* The sample project of lessons 11 to 16, from a made-up Union Parishad. */

export type PartId = 'rules' | 'format' | 'info';

export interface SamplePart {
  id: PartId;
  icon: IconId;
  name: Bi;
  lines: Bi[];
}

export const PARTS: SamplePart[] = [
  {
    id: 'rules',
    icon: 'words',
    name: { en: 'Rules', bn: 'নিয়ম' },
    lines: [
      { en: 'Use simple words', bn: 'সহজ ভাষায় লেখো' },
      { en: 'Say it in two sentences', bn: 'দুই বাক্যে লেখো' },
      { en: 'If a fact is missing, write [blank]', bn: 'তথ্য না থাকলে [ফাঁকা] লেখো' },
    ],
  },
  {
    id: 'format',
    icon: 'report',
    name: { en: 'Format', bn: 'ছক' },
    lines: [
      { en: 'Memo number and date', bn: 'স্মারক নম্বর ও তারিখ' },
      { en: 'Subject', bn: 'বিষয়' },
      { en: 'Post of the signer', bn: 'স্বাক্ষরকারীর পদ' },
    ],
  },
  {
    id: 'info',
    icon: 'home',
    name: { en: 'Office information', bn: 'অফিসের তথ্য' },
    lines: [
      { en: 'Shapla Union Parishad', bn: 'শাপলা ইউনিয়ন পরিষদ' },
      { en: 'Opens at 9 am', bn: 'সকাল ৯টায় খোলে' },
      { en: 'Signer: Administrative Officer', bn: 'স্বাক্ষরকারী: প্রশাসনিক কর্মকর্তা' },
    ],
  },
];

export const ALL: PartId[] = PARTS.map((p) => p.id);

export const REQUEST: Bi = {
  en: 'Write a notice: the office is closed on 16 December, Victory Day.',
  bn: 'নোটিশ লেখো: ১৬ ডিসেম্বর বিজয় দিবসে অফিস বন্ধ।',
};
