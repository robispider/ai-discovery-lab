import type { Bi } from '../../i18n';

export const MOPA_CHARTER = {
  id: 'mopa-information-service',
  url: 'https://mopa.gov.bd/pages/static-pages/694139d5c4774958d7b52637',
  checkedOn: '2026-12-03',
  title: { en: 'MOPA Citizen’s Charter excerpt', bn: 'জনপ্রশাসন মন্ত্রণালয়ের সিটিজেন চার্টারের অংশ' },
  locator: {
    en: 'Administration · Citizen services · Row 1 (Information provision)',
    bn: 'প্রশাসন · নাগরিক সেবা · ১ নম্বর সারি (তথ্য প্রদান)',
  },
  fields: [
    {
      id: 'form',
      label: { en: 'Application form', bn: 'আবেদন ফরম' },
      value: {
        en: 'Use the designated form available from the Information Commission and MOPA websites.',
        bn: 'তথ্য কমিশন ও জনপ্রশাসন মন্ত্রণালয়ের ওয়েবসাইটে পাওয়া নির্ধারিত ফরম ব্যবহার করুন।',
      },
    },
    {
      id: 'fee',
      label: { en: 'Fee', bn: 'ফি' },
      value: { en: 'Tk 2 per page or actual cost.', bn: 'প্রতি পৃষ্ঠা ২ টাকা অথবা প্রকৃত খরচ।' },
    },
    {
      id: 'time',
      label: { en: 'Time from receipt', bn: 'আবেদন পাওয়ার পর সময়' },
      value: {
        en: 'Within 20 working days, or within 30 working days if a third party is involved.',
        bn: '২০ কার্যদিবসের মধ্যে, বা তৃতীয় পক্ষ জড়িত থাকলে ৩০ কার্যদিবসের মধ্যে।',
      },
    },
  ],
  unknownLabel: { en: 'Online tracking', bn: 'অনলাইনে আবেদনের অবস্থা দেখা' },
  unknown: { en: 'Not stated in this source', bn: 'এই উৎসে উল্লেখ নেই' },
} as const;

export const CHARTER_CONTEXT: Bi = {
  en: 'Use the attached MOPA Citizen’s Charter excerpt, Administration section, citizen services, row 1 (Information provision).',
  bn: 'সংযুক্ত জনপ্রশাসন মন্ত্রণালয়ের সিটিজেন চার্টারের প্রশাসন অংশের নাগরিক সেবা তালিকার ১ নম্বর সারি (তথ্য প্রদান) ব্যবহার করো।',
};

export const CHARTER_TASK: Bi = {
  en: 'Prepare a short citizen-facing table with the application form, fee, time in working days, and any conditions.',
  bn: 'নাগরিকের জন্য আবেদন ফরম, ফি, কার্যদিবসে সময়সীমা ও প্রযোজ্য শর্ত ছোট একটি ছকে দাও।',
};

export const CHARTER_FORMAT: Bi = {
  en: 'Give the source row for each answer. Write “Not stated in this source” for missing facts. Keep qualifications such as the third-party condition.',
  bn: 'প্রতিটি উত্তরের সঙ্গে উৎসের সারি উল্লেখ করো। তথ্য না থাকলে লেখো “এই উৎসে উল্লেখ নেই”। তৃতীয় পক্ষের সংশ্লিষ্টতার মতো শর্তগুলো বজায় রাখো।',
};

export const CHARTER_PROMPT: Bi = {
  en: `${CHARTER_CONTEXT.en} ${CHARTER_TASK.en} ${CHARTER_FORMAT.en}`,
  bn: `${CHARTER_CONTEXT.bn} ${CHARTER_TASK.bn} ${CHARTER_FORMAT.bn}`,
};
