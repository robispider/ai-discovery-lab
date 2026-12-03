import type { Bi } from '../../i18n';

export const DEADLINE: Bi = { en: '12 February 2027', bn: '১২ ফেব্রুয়ারি ২০২৭' };
export const TRACKER_DEADLINE: Bi = { en: '15 February 2027', bn: '১৫ ফেব্রুয়ারি ২০২৭' };
export const CAMP_DATE: Bi = { en: '20 February 2027', bn: '২০ ফেব্রুয়ারি ২০২৭' };
export const LOCATION: Bi = { en: 'Ward 7 Community Centre', bn: '৭ নম্বর ওয়ার্ড কমিউনিটি সেন্টার' };
export const OWNER_PENDING: Bi = { en: 'Awaiting confirmation', bn: 'নিশ্চিতকরণের অপেক্ষায়' };
const UNKNOWN: Bi = { en: 'Blank', bn: 'ফাঁকা' };

export const DOCUMENTS: { id: string; name: Bi; reference: Bi; facts: [Bi, Bi][] }[] = [
  {
    id: 'circular',
    name: { en: 'Current signed circular', bn: 'বর্তমান স্বাক্ষরিত পরিপত্র' },
    reference: { en: 'Circular 07, page 1', bn: 'পরিপত্র ০৭, পৃষ্ঠা ১' },
    facts: [
      [{ en: 'Camp date', bn: 'ক্যাম্পের তারিখ' }, CAMP_DATE],
      [{ en: 'Venue', bn: 'স্থান' }, LOCATION],
      [{ en: 'Registration deadline', bn: 'নিবন্ধনের শেষ তারিখ' }, DEADLINE],
    ],
  },
  {
    id: 'sample',
    name: { en: 'Previous approved notice', bn: 'আগের অনুমোদিত নোটিশ' },
    reference: { en: 'January camp notice, page 1', bn: 'জানুয়ারির ক্যাম্পের নোটিশ, পৃষ্ঠা ১' },
    facts: [
      [
        { en: 'Layout', bn: 'কাঠামো' },
        {
          en: 'Heading, camp date and venue, registration deadline',
          bn: 'শিরোনাম, ক্যাম্পের তারিখ ও স্থান, নিবন্ধনের শেষ তারিখ',
        },
      ],
      [
        { en: 'Previous deadline', bn: 'আগের শেষ তারিখ' },
        { en: '10 January 2027', bn: '১০ জানুয়ারি ২০২৭' },
      ],
    ],
  },
  {
    id: 'tracker',
    name: { en: 'Internal tracker', bn: 'অভ্যন্তরীণ ট্র্যাকার' },
    reference: { en: 'Tracker, row 4', bn: 'ট্র্যাকার, সারি ৪' },
    facts: [
      [{ en: 'Registration deadline', bn: 'নিবন্ধনের শেষ তারিখ' }, TRACKER_DEADLINE],
      [{ en: 'Responsible officer', bn: 'দায়িত্বপ্রাপ্ত কর্মকর্তা' }, UNKNOWN],
    ],
  },
];
