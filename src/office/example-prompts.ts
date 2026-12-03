import { pickBi } from '../i18n';
import type { Lang } from '../store/useLab';
import { DOCUMENTS } from './circular-notice/content';
import { HEADS, ROWS } from './excel/content';
import type { OfficePromptExample } from './types';

export const MEMO_DRAFT = {
  en: 'Memo 24, issued 4 February. All units are requested to send their monthly service totals to the Planning Desk by 12 February. Please submit one consolidated return per unit to help the desk combine the figures.',
  bn: '৪ ফেব্রুয়ারির ২৪ নম্বর স্মারক। সব শাখাকে ১২ ফেব্রুয়ারির মধ্যে পরিকল্পনা ডেস্কে মাসিক সেবার মোট সংখ্যা পাঠানোর অনুরোধ করা হলো। তথ্য একত্র করার সুবিধার জন্য প্রতি শাখা একটি সমন্বিত প্রতিবেদন পাঠাবে।',
};

export const BETTER_ANSWER_EXAMPLES = [
  {
    id: 'shorten-memo',
    cheatSheet: {
      template: {
        en: 'Revise [draft] for [audience]. Make it [shorter, more formal, or a table]. Preserve [facts and conditions]. Return only the revision.',
        bn: '[পাঠক]-এর জন্য [খসড়া] সংশোধন করুন। [আরও সংক্ষিপ্ত করুন, ভাষা আরও আনুষ্ঠানিক করুন, অথবা ছকে সাজান]। [তথ্য ও শর্ত] ঠিক রাখুন। শুধু সংশোধিত লেখাটি দিন।',
      },
      review: {
        en: 'Compare names, dates, amounts and conditions with the original.',
        bn: 'মূল লেখার সঙ্গে নাম, তারিখ, পরিমাণ ও শর্ত মিলিয়ে দেখুন।',
      },
    },
    title: { en: 'Shorten the memo without losing facts', bn: 'তথ্য ঠিক রেখে স্মারক ছোট করুন' },
    prompt: {
      en: `Shorten this staff memo to 30 words or fewer. Keep the memo number, issue date, deadline, recipient desk and one consolidated return per unit. Keep a polite tone. Return only the revised memo.\n\n${MEMO_DRAFT.en}`,
      bn: `কর্মীদের এই স্মারকটি ৩০ শব্দের মধ্যে ছোট করো। স্মারক নম্বর, জারির তারিখ, জমা দেওয়ার শেষ দিন, প্রাপক ডেস্ক এবং প্রতি শাখায় একটি সমন্বিত প্রতিবেদন দেওয়ার কথা রাখো। ভাষা ভদ্র রাখো। শুধু সংশোধিত স্মারক দাও।\n\n${MEMO_DRAFT.bn}`,
    },
    check: {
      en: 'The shorter version still has memo 24, 4 February, 12 February, the Planning Desk and one return per unit.',
      bn: 'ছোট সংস্করণেও ২৪ নম্বর স্মারক, ৪ ফেব্রুয়ারি, ১২ ফেব্রুয়ারি, পরিকল্পনা ডেস্ক এবং প্রতি শাখায় একটি প্রতিবেদনের কথা থাকবে।',
    },
  },
] satisfies OfficePromptExample[];

export const ORDER_COMPLAINT = {
  en: 'Ten days! Where is my order?!',
  bn: 'দশ দিন হয়ে গেল! আমার অর্ডার কোথায়?!',
};

export const LETTER_EXAMPLES = [
  {
    id: 'complaint-reply',
    cheatSheet: {
      template: {
        en: 'Draft a [tone] email to [recipient] about [issue]. Use [confirmed facts]. Give a subject and the next step [action]. Leave unconfirmed dates and promises out.',
        bn: '[প্রাপক]-কে [বিষয়] নিয়ে [ভাষার ধরন] বজায় রেখে একটি ইমেইল লিখুন। [নিশ্চিত তথ্য] ব্যবহার করুন। বিষয় ও পরবর্তী করণীয় [কাজ] দিন। অনিশ্চিত তারিখ ও প্রতিশ্রুতি বাদ দিন।',
      },
      review: {
        en: 'Check that the recipient knows what to do next and every commitment is confirmed.',
        bn: 'প্রাপক পরবর্তী করণীয় বুঝতে পারবেন কি না এবং প্রতিটি প্রতিশ্রুতি নিশ্চিত কি না, দেখুন।',
      },
    },
    title: { en: 'Reply to the delayed-order complaint', bn: 'অর্ডার দেরির অভিযোগের উত্তর দিন' },
    prompt: {
      en: `Draft a polite email to this customer. Include a subject, greeting, brief apology, clear next step and sign-off. Ask for the order number so the service team can check the status. The delivery date and reason for the delay are unknown. Use fewer than 80 words.\n\nCustomer message: “${ORDER_COMPLAINT.en}”`,
      bn: `এই গ্রাহককে একটি ভদ্র ইমেইল লেখো। বিষয়, সম্বোধন, সংক্ষিপ্ত দুঃখপ্রকাশ, পরের পদক্ষেপ ও সমাপ্তি রাখো। সেবা দল যাতে অর্ডারের অবস্থা দেখতে পারে, সে জন্য অর্ডার নম্বর চাও। পণ্য পৌঁছানোর তারিখ ও দেরির কারণ জানা নেই। ৮০ শব্দের কমে লেখো।\n\nগ্রাহকের বার্তা: “${ORDER_COMPLAINT.bn}”`,
    },
    check: {
      en: 'The reply acknowledges the delay and asks for the order number. It leaves the reason and delivery date open.',
      bn: 'উত্তরে দেরির কথা স্বীকার করে অর্ডার নম্বর চাওয়া হবে। কারণ ও পণ্য পৌঁছানোর তারিখ অনির্ধারিত থাকবে।',
    },
  },
] satisfies OfficePromptExample[];

export const MINUTES_NOTES = [
  { en: 'Meeting: 5 June', bn: 'সভা: ৫ জুন' },
  { en: '8 people came', bn: '৮ জন এসেছেন' },
  { en: 'Budget: 20,000', bn: 'বাজেট: ২০,০০০' },
  { en: 'Karim buys chairs', bn: 'করিম চেয়ার কিনবেন' },
];

export const MINUTES_EXAMPLES = [
  {
    id: 'checked-minutes',
    cheatSheet: {
      template: {
        en: 'Turn [notes] into minutes with decisions and a table for Action, Owner and Deadline. Use only the notes. Mark anything missing as “Not recorded”.',
        bn: '[নোট] থেকে সিদ্ধান্ত ও করণীয়, দায়িত্বপ্রাপ্ত ব্যক্তি এবং সময়সীমার ছকসহ কার্যবিবরণী তৈরি করুন। শুধু নোটের তথ্য ব্যবহার করুন। তথ্য না থাকলে লিখুন “উল্লেখ নেই”।',
      },
      review: {
        en: 'Match each decision, owner and deadline to the notes.',
        bn: 'প্রতিটি সিদ্ধান্ত, দায়িত্বপ্রাপ্ত ব্যক্তি ও সময়সীমা নোটের সঙ্গে মিলিয়ে দেখুন।',
      },
    },
    title: { en: 'Write minutes from the same notes', bn: 'একই নোট থেকে কার্যবিবরণী লিখুন' },
    prompt: {
      en: `Turn these rough notes into short meeting minutes. State the meeting date, attendance and budget. Make an action table with columns Action, Owner and Deadline. Use only the notes and write “Not recorded” for a missing deadline.\n\n${MINUTES_NOTES.map(({ en }) => `- ${en}`).join('\n')}`,
      bn: `এই খসড়া নোট থেকে ছোট একটি সভার কার্যবিবরণী লেখো। সভার তারিখ, উপস্থিতির সংখ্যা ও বাজেট উল্লেখ করো। কাজ, দায়িত্বপ্রাপ্ত ব্যক্তি ও সময়সীমা দিয়ে একটি ছক বানাও। শুধু নোটের তথ্য ব্যবহার করো। সময়সীমা না থাকলে “উল্লেখ করা হয়নি” লেখো।\n\n${MINUTES_NOTES.map(({ bn }) => `- ${bn}`).join('\n')}`,
    },
    check: {
      en: 'The minutes say 5 June, 8 attendees and a budget of 20,000. Karim is assigned to buy chairs. The deadline and any consensus are absent from the notes.',
      bn: 'কার্যবিবরণীতে ৫ জুন, ৮ জন উপস্থিত ও ২০,০০০ বাজেট থাকবে। চেয়ার কেনার দায়িত্ব করিমের। সময়সীমা বা সবার সম্মতির কথা নোটে নেই।',
    },
  },
] satisfies OfficePromptExample[];

function sheetText(lang: Lang) {
  const header = HEADS.map((label) => pickBi(label, lang).text).join(',');
  const rows = ROWS.map(({ item, team, cost }) =>
    [pickBi(item, lang).text, pickBi(team, lang).text, cost].join(','),
  );
  return [header, ...rows].join('\n');
}

export const TRANSLATION_DEADLINE = { en: 'Send the form before Friday.', bn: 'শুক্রবারের আগে ফরম পাঠান।' };
export const TRANSLATION_DOCUMENT = { en: 'Bring a copy of your ID.', bn: 'পরিচয়পত্রের ফটোকপি আনুন।' };

export const EXCEL_EXAMPLES = [
  {
    id: 'paper-total',
    cheatSheet: {
      template: {
        en: 'For the data in [cell range] with headers [column names], give an Excel formula for [calculation] when [condition]. Use [sample rows] to show the expected result.',
        bn: '[সেল রেঞ্জ]-এর তথ্য ও [কলামের নাম] ব্যবহার করে [শর্ত] পূরণ হলে [হিসাব] করার এক্সেল সূত্র দিন। [নমুনা সারি] দিয়ে প্রত্যাশিত ফল দেখান।',
      },
      review: {
        en: 'Check the formula’s ranges and calculate the sample result by hand.',
        bn: 'সূত্রের সেল রেঞ্জ মিলিয়ে দেখুন এবং নমুনার ফল হাতে হিসাব করুন।',
      },
    },
    title: { en: 'Calculate the paper total in Excel', bn: 'এক্সেলে কাগজের মোট খরচ হিসাব করুন' },
    prompt: {
      en: `This CSV is in Excel cells A1:C7, with headers in row 1. Give one Excel formula that totals Cost only for rows where Item is Paper, across all teams. Show the matching costs and the expected total so I can check your formula.\n\n${sheetText('en')}`,
      bn: `এই CSV-টি এক্সেলের A1:C7 ঘরে আছে, শিরোনাম প্রথম সারিতে। সব দলের মধ্যে শুধু পণ্য “কাগজ” হলে খরচ যোগ করার একটি এক্সেল সূত্র দাও। সূত্রটি মেলাতে যে খরচগুলো যোগ হবে ও প্রত্যাশিত মোট দেখাও।\n\n${sheetText('bn')}`,
    },
    check: {
      en: 'The formula uses the Item and Cost columns, for example SUMIF. It adds 500, 300 and 200 for a total of 1,000.',
      bn: 'সূত্রটি পণ্য ও খরচের কলাম ব্যবহার করবে, যেমন SUMIF। ৫০০, ৩০০ ও ২০০ যোগ হয়ে মোট ১,০০০ হবে।',
    },
  },
  {
    id: 'verify-translation',
    cheatSheet: {
      template: {
        en: 'Translate [text] into [target language], then independently translate it back into [source language]. Put the original, translation and back-translation side by side.',
        bn: '[লেখা] [লক্ষ্য ভাষা]-তে অনুবাদ করুন। এরপর সেই অনুবাদ থেকে স্বাধীনভাবে আবার [মূল ভাষা]-তে অনুবাদ করুন। মূল লেখা, অনুবাদ ও উল্টো অনুবাদ পাশাপাশি দিন।',
      },
      review: {
        en: 'Compare names, numbers, deadlines, document types and obligations against the original.',
        bn: 'মূল লেখার সঙ্গে নাম, সংখ্যা, সময়সীমা, নথির ধরন ও বাধ্যবাধকতা মিলিয়ে দেখুন।',
      },
    },
    title: { en: 'Translate and check the meaning', bn: 'অনুবাদ করে অর্থ মিলিয়ে দেখুন' },
    prompt: {
      en: `Translate these instructions into Bangla. Then translate your Bangla version back into English without copying the originals. Show Original, Translation and Back-translation side by side. Check that the deadline direction and type of ID document still mean the same thing.\n\n1. ${TRANSLATION_DEADLINE.en}\n2. ${TRANSLATION_DOCUMENT.en}`,
      bn: `এই নির্দেশনাগুলো ইংরেজিতে অনুবাদ করো। এরপর মূল লেখা কপি না করে ইংরেজি অনুবাদ থেকে আবার বাংলায় ফেরাও। মূল লেখা, অনুবাদ ও ফেরত অনুবাদ পাশাপাশি দেখাও। সময়সীমার অর্থ এবং কী ধরনের পরিচয়পত্র আনতে হবে, তা একই আছে কি না মিলিয়ে দেখো।\n\n১. ${TRANSLATION_DEADLINE.bn}\n২. ${TRANSLATION_DOCUMENT.bn}`,
    },
    check: {
      en: 'The back-translation still says before Friday and a copy of the ID.',
      bn: 'ফেরত অনুবাদে শুক্রবারের আগে এবং পরিচয়পত্রের ফটোকপি আনতে বলা থাকবে।',
    },
  },
] satisfies OfficePromptExample[];

function circularSources(lang: Lang) {
  return DOCUMENTS.map(({ reference, facts }) =>
    [
      pickBi(reference, lang).text,
      ...facts.map(([field, value]) => `- ${pickBi(field, lang).text} — ${pickBi(value, lang).text}`),
    ].join('\n'),
  ).join('\n\n');
}

export const CIRCULAR_EXAMPLES = [
  {
    id: 'prepare-notice',
    cheatSheet: {
      template: {
        en: 'Draft a notice for approval from [current signed circular]. Use [old approved notice] for layout only. List conflicting or missing facts with page or row references for review.',
        bn: '[বর্তমান স্বাক্ষরিত পরিপত্র] থেকে অনুমোদনের জন্য বিজ্ঞপ্তির খসড়া লিখুন। [পুরোনো অনুমোদিত বিজ্ঞপ্তি] শুধু বিন্যাসের জন্য ব্যবহার করুন। যেসব তথ্য পরস্পরবিরোধী বা অনুপস্থিত, সেগুলো পৃষ্ঠা বা সারির উল্লেখসহ পর্যালোচনার জন্য তালিকাভুক্ত করুন।',
      },
      review: {
        en: 'Confirm dates and duties against the signed circular and resolve open questions before issuing.',
        bn: 'তারিখ ও দায়িত্ব স্বাক্ষরিত পরিপত্রের সঙ্গে মিলিয়ে দেখুন এবং বিজ্ঞপ্তি জারির আগে অমীমাংসিত বিষয় যাচাই করুন।',
      },
    },
    title: { en: 'Draft a notice with review notes', bn: 'পর্যালোচনার নোটসহ নোটিশের খসড়া করুন' },
    prompt: {
      en: `Use these fictional office documents to prepare two sections: Draft notice for approval and Internal review notes. Take the current camp facts from the signed circular and use the previous notice only for layout. In the review notes, cite the page or row for both deadlines and flag the missing officer. Mark the draft for review before publication.\n\n${circularSources('en')}`,
      bn: `এই কাল্পনিক দাপ্তরিক নথিগুলো থেকে দুইটি অংশ বানাও: অনুমোদনের জন্য নোটিশের খসড়া এবং অভ্যন্তরীণ পর্যালোচনার নোট। বর্তমান ক্যাম্পের তথ্য স্বাক্ষরিত পরিপত্র থেকে নাও এবং পুরোনো নোটিশ শুধু কাঠামোর নমুনা হিসেবে ব্যবহার করো। পর্যালোচনার নোটে দুইটি সময়সীমার পৃষ্ঠা বা সারি উল্লেখ করো এবং দায়িত্বপ্রাপ্ত কর্মকর্তার তথ্য নেই তা জানাও। প্রকাশের আগে খসড়া পর্যালোচনার জন্য চিহ্নিত করো।\n\n${circularSources('bn')}`,
    },
    check: {
      en: 'The draft uses 12 February 2027. The review notes flag both dates and their sources, and ask who is responsible before issuing the notice.',
      bn: 'খসড়ায় ১২ ফেব্রুয়ারি ২০২৭ থাকবে। পর্যালোচনার নোটে দুই তারিখ ও তাদের উৎস থাকবে এবং নোটিশ জারির আগে দায়িত্বপ্রাপ্ত কর্মকর্তাকে নিশ্চিত করতে বলা হবে।',
    },
  },
] satisfies OfficePromptExample[];

export const SPORTS_DAY = { en: 'Staff sports day', bn: 'কর্মীদের ক্রীড়া দিবস' };
export const SPORTS_DAY_WHEN = {
  en: 'Friday 12 June, 9 am, City Park',
  bn: 'শুক্রবার ১২ জুন, সকাল ৯টা, সিটি পার্ক',
};
const eventDetails = {
  en: `${SPORTS_DAY.en} — ${SPORTS_DAY_WHEN.en}`,
  bn: `${SPORTS_DAY.bn} — ${SPORTS_DAY_WHEN.bn}`,
};

export const POSTER_EXAMPLES = [
  {
    id: 'poster-artwork',
    cheatSheet: {
      template: {
        en: 'Create a [size and orientation] poster background for [event and audience]. Use [visual style] and leave [area] clear for the text. Generate the artwork without lettering.',
        bn: '[অনুষ্ঠান ও দর্শক]-এর জন্য [মাপ ও দিক] অনুযায়ী পোস্টারের পটভূমি তৈরি করুন। [দৃশ্যশৈলী] ব্যবহার করুন ও লেখার জন্য [জায়গা] খালি রাখুন। ছবিতে কোনো লেখা দেবেন না।',
      },
      review: {
        en: 'Make sure the title and verified event details fit clearly in the editable space.',
        bn: 'সম্পাদনাযোগ্য জায়গায় শিরোনাম ও যাচাই করা অনুষ্ঠানের তথ্য স্পষ্টভাবে বসে কি না, দেখুন।',
      },
    },
    title: { en: 'Create poster artwork', bn: 'পোস্টারের ছবি তৈরি করুন' },
    prompt: {
      en: `Create a tall illustrated poster background for this event: ${eventDetails.en}. Use bright colours and one large, simple drawing of a sports activity in a park. Leave the upper third clear for an editable heading, date and venue. Include no words, logos or phone numbers in the artwork.`,
      bn: `এই অনুষ্ঠানের জন্য লম্বা পোস্টারের আঁকা পটভূমি বানাও: ${eventDetails.bn}। উজ্জ্বল রং ও পার্কে খেলাধুলার একটি বড়, সহজ ছবি রাখো। পরে শিরোনাম, তারিখ ও জায়গা বসানোর জন্য ওপরের এক-তৃতীয়াংশ ফাঁকা রাখো। ছবিতে কোনো লেখা, লোগো বা ফোন নম্বর রেখো না।`,
    },
    check: {
      en: 'The artwork leaves space for you to add the verified event details yourself.',
      bn: 'যাচাই করা অনুষ্ঠানের তথ্য নিজে বসানোর জন্য ছবিতে ফাঁকা জায়গা থাকবে।',
    },
  },
  {
    id: 'video-storyboard',
    cheatSheet: {
      template: {
        en: 'Plan a [duration] video for [audience] using [verified facts]. Give a table with time, shot and narration for each scene. Use scenes we can film at [location].',
        bn: '[দর্শক]-এর জন্য [যাচাই করা তথ্য] দিয়ে [দৈর্ঘ্য]-এর ভিডিও পরিকল্পনা করুন। প্রতিটি দৃশ্যের সময়, কী ধারণ করতে হবে ও কী বলতে হবে, ছকে দিন। [স্থান]-এ ধারণ করা যাবে এমন দৃশ্য বেছে নিন।',
      },
      review: {
        en: 'Add up the scene times and compare the narration with the event facts.',
        bn: 'দৃশ্যগুলোর সময় যোগ করুন এবং বক্তব্যের সঙ্গে অনুষ্ঠানের তথ্য মিলিয়ে দেখুন।',
      },
    },
    title: { en: 'Plan a short video', bn: 'ছোট ভিডিওর পরিকল্পনা করুন' },
    prompt: {
      en: `Plan a 30-second announcement video for ${eventDetails.en}. Give four scenes in a table with seconds, what to film and what to say. Keep the event details exact and use simple scenes we can film in a park.`,
      bn: `${eventDetails.bn} অনুষ্ঠানের জন্য ৩০ সেকেন্ডের একটি ঘোষণা ভিডিওর পরিকল্পনা করো। চারটি দৃশ্যের জন্য কত সেকেন্ড, কী ধারণ করব ও কী বলব তা ছকে দাও। অনুষ্ঠানের তথ্য ঠিক রাখো এবং পার্কে ধারণ করা যাবে এমন সহজ দৃশ্য বাছো।`,
    },
    check: {
      en: 'There are four filmable scenes that total 30 seconds. The spoken details match the event.',
      bn: 'ধারণ করা যাবে এমন চারটি দৃশ্য থাকবে, মোট সময় ৩০ সেকেন্ড। কথায় অনুষ্ঠানের তথ্য ঠিক থাকবে।',
    },
  },
  {
    id: 'voice-announcement',
    cheatSheet: {
      template: {
        en: 'Write a [duration] spoken announcement for [audience] in [language]. Use only [verified facts]. Keep sentences short and repeat [essential detail].',
        bn: '[শ্রোতা]-এর জন্য [ভাষা]-তে [দৈর্ঘ্য]-এর ঘোষণার স্ক্রিপ্ট লিখুন। শুধু [যাচাই করা তথ্য] ব্যবহার করুন। বাক্য ছোট রাখুন এবং [জরুরি তথ্য] আবার বলুন।',
      },
      review: {
        en: 'Read it aloud to check timing, pronunciation and essential details.',
        bn: 'জোরে পড়ে সময়, উচ্চারণ ও জরুরি তথ্য ঠিক আছে কি না, যাচাই করুন।',
      },
    },
    title: { en: 'Write a voice announcement', bn: 'কণ্ঠে পড়ার ঘোষণা লিখুন' },
    prompt: {
      en: `Write a 20-second voice announcement for ${eventDetails.en}. Use short sentences that sound natural when read aloud. Say the date twice. Use only the provided event facts.`,
      bn: `${eventDetails.bn} অনুষ্ঠানের জন্য কণ্ঠে পড়ার মতো ২০ সেকেন্ডের ঘোষণা লেখো। জোরে পড়তে স্বাভাবিক শোনায় এমন ছোট বাক্য ব্যবহার করো। তারিখ দুবার বলো। শুধু দেওয়া তথ্য ব্যবহার করো।`,
    },
    check: {
      en: 'Read it aloud. Listen for the date twice, the 9 am time and City Park, and check that it takes about 20 seconds.',
      bn: 'জোরে পড়ুন। তারিখ দুবার, সকাল ৯টা এবং সিটি পার্ক শোনা যায় কি না ও প্রায় ২০ সেকেন্ড লাগে কি না মিলিয়ে নিন।',
    },
  },
] satisfies OfficePromptExample[];
