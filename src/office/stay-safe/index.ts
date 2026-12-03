import type { OfficeContent } from '../types';
import { Cleaner, Remember, RemoveDetails, WhatNow, WholeMessage } from './slides';

/** Lesson 3: private details, invented facts, and fake calls and videos. */
export const staySafe: OfficeContent = {
  guideTitle: { en: 'Never paste these', bn: 'এগুলো কখনো পেস্ট করবেন না' },
  guide: [
    {
      term: { en: 'Logins', bn: 'লগইন' },
      text: { en: 'Passwords and codes', bn: 'পাসওয়ার্ড ও ওটিপি' },
    },
    {
      term: { en: 'Identity', bn: 'পরিচয়' },
      text: { en: 'ID and passport numbers', bn: 'পরিচয়পত্র ও পাসপোর্ট নম্বর' },
    },
    { term: { en: 'Money', bn: 'টাকা' }, text: { en: 'Bank and card details', bn: 'ব্যাংক ও কার্ডের তথ্য' } },
    {
      term: { en: 'Records', bn: 'নথি' },
      text: { en: 'Staff and patient files', bn: 'কর্মী ও রোগীর ফাইল' },
    },
    {
      term: { en: 'Secrets', bn: 'গোপনীয়' },
      text: { en: 'Confidential plans', bn: 'গোপন পরিকল্পনা' },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'You paste a customer’s whole message into an AI tool. Where does it go?',
        bn: 'গ্রাহকের পুরো বার্তা এআই টুলে পেস্ট করলেন। তথ্য কোথায় যায়?',
      },
      View: WholeMessage,
    },
    see: {
      brief: {
        en: 'Black out each private detail.',
        bn: 'প্রতিটি ব্যক্তিগত তথ্যে চাপ দিয়ে ঢেকে দিন।',
      },
      View: RemoveDetails,
    },
    try: {
      brief: {
        en: 'AI can fake a voice, a video or a fact. What do you do?',
        bn: 'এআই কণ্ঠ, ভিডিও বা তথ্য নকল করতে পারে। আপনি কী করবেন?',
      },
      View: WhatNow,
    },
    use: {
      brief: {
        en: 'Remove private details from the editable copy, then confirm your review.',
        bn: 'সম্পাদনাযোগ্য কপি থেকে ব্যক্তিগত তথ্য সরান, তারপর যাচাই নিশ্চিত করুন।',
      },
      View: Cleaner,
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
