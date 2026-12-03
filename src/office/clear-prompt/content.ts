import type { Bi } from '../../i18n';
import type { IconId } from '../art';
import type { Question } from '../kit';
import { CHARTER_CONTEXT, CHARTER_FORMAT, CHARTER_TASK } from '../sources/mopa-charter';

export const PARTS = ['role', 'context', 'task', 'format'] as const;
export type PromptPart = (typeof PARTS)[number];
export type Chosen = Record<PromptPart, boolean>;

export const VAGUE: Bi = { en: 'Write an email about a meeting.', bn: 'একটি সভা নিয়ে ইমেইল লেখো।' };

export const PART_INFO: Record<PromptPart, { icon: IconId; name: Bi; asks: Bi }> = {
  role: {
    icon: 'person',
    name: { en: 'Role', bn: 'ভূমিকা' },
    asks: { en: 'Add a role if a particular perspective helps.', bn: 'বিশেষ দৃষ্টিভঙ্গি দরকার হলে ভূমিকা দিন।' },
  },
  context: {
    icon: 'notice',
    name: { en: 'Context', bn: 'প্রেক্ষাপট' },
    asks: { en: 'What is going on?', bn: 'কী ঘটেছে?' },
  },
  task: {
    icon: 'pen',
    name: { en: 'Task', bn: 'কাজ' },
    asks: { en: 'What do you want?', bn: 'আপনি কী চান?' },
  },
  format: {
    icon: 'list',
    name: { en: 'Format', bn: 'ধরন' },
    asks: { en: 'How should it look?', bn: 'দেখতে কেমন হবে?' },
  },
};

export const MEETING: Record<PromptPart, Bi> = {
  role: { en: 'You are an office administrator.', bn: 'তুমি একজন অফিস প্রশাসক।' },
  context: {
    en: 'Our monthly meeting has moved from Monday to Wednesday at 11 am.',
    bn: 'আমাদের মাসিক সভা সোমবার থেকে সরিয়ে বুধবার সকাল ১১টায় নেওয়া হয়েছে।',
  },
  task: {
    en: 'Write an email telling all staff about the new time.',
    bn: 'নতুন সময় জানিয়ে সব কর্মীকে একটি ইমেইল লেখো।',
  },
  format: {
    en: 'Keep it polite and under 80 words, with a subject line.',
    bn: 'ভদ্র ভাষায়, ৮০ শব্দের মধ্যে, বিষয়ের লাইনসহ লেখো।',
  },
};

/** A piece of the AI's answer, and the part of the prompt that caused it. */
export interface Piece {
  text: Bi;
  from?: PromptPart;
}

/** The answer to the meeting prompt, as paragraphs, for any mix of the four parts. */
export function answerFor(on: Chosen): Piece[][] {
  const subject: Piece = {
    from: 'format',
    text: on.context
      ? { en: 'Subject: Monthly meeting moved to Wednesday, 11 am', bn: 'বিষয়: মাসিক সভা বুধবার সকাল ১১টায়' }
      : { en: 'Subject: About the meeting', bn: 'বিষয়: সভা প্রসঙ্গে' },
  };
  const greeting: Piece = on.task
    ? { from: 'task', text: { en: 'Dear colleagues,', bn: 'প্রিয় সহকর্মীবৃন্দ,' } }
    : { text: { en: 'Dear [name],', bn: 'প্রিয় [নাম],' } };
  const smallTalk: Piece = {
    text: {
      en: 'I hope this email finds you well. I am writing to inform you about an important matter.',
      bn: 'আশা করি আপনি ভালো আছেন। একটি গুরুত্বপূর্ণ বিষয় জানাতে আপনাকে লিখছি।',
    },
  };
  const news: Piece = on.context
    ? {
        from: 'context',
        text: {
          en: 'Our monthly meeting has moved from Monday to Wednesday at 11 am.',
          bn: 'আমাদের মাসিক সভা সোমবারের বদলে বুধবার সকাল ১১টায় হবে।',
        },
      }
    : on.task
      ? {
          from: 'task',
          text: {
            en: 'The time of our meeting has changed. It is now on [day] at [time].',
            bn: 'আমাদের সভার সময় বদলেছে। নতুন সময়: [দিন], [সময়]।',
          },
        }
      : {
          text: { en: 'There will be a meeting on [day] at [time].', bn: 'একটি সভা হবে: [দিন], [সময়]।' },
        };
  const request: Piece = on.task
    ? {
        from: 'task',
        text: {
          en: 'Please update your calendar and tell me if you cannot come.',
          bn: 'অনুগ্রহ করে ক্যালেন্ডারে সময়টি বদলে নিন এবং আসতে না পারলে জানান।',
        },
      }
    : {
        text: {
          en: 'Please let me know if you have any questions.',
          bn: 'কোনো প্রশ্ন থাকলে অনুগ্রহ করে জানাবেন।',
        },
      };
  const thanks: Piece = {
    from: 'format',
    text: { en: 'Thank you for your understanding.', bn: 'সহযোগিতার জন্য ধন্যবাদ।' },
  };
  const filler: Piece = {
    text: {
      en: 'Meetings are a valuable chance to share ideas, discuss progress and work together as a team. Your presence will be greatly appreciated, and I look forward to a useful discussion with everyone.',
      bn: 'সভা হলো মতবিনিময়, অগ্রগতি আলোচনা ও দল হিসেবে একসাথে কাজ করার মূল্যবান সুযোগ। আপনার উপস্থিতি আমাদের জন্য অত্যন্ত আনন্দের হবে এবং সবার সঙ্গে ফলপ্রসূ আলোচনার অপেক্ষায় রইলাম।',
    },
  };
  const signOff: Piece = on.role
    ? { from: 'role', text: { en: 'Kind regards, Office Administration', bn: 'শুভেচ্ছান্তে, অফিস প্রশাসন' } }
    : {
        text: {
          en: 'Best regards',
          bn: 'শুভেচ্ছান্তে',
        },
      };

  return on.format
    ? [[subject], [greeting], [news], [request, thanks], [signOff]]
    : [[greeting], [smallTalk, news], [request], [filler], [signOff]];
}

/** The answer to VAGUE. Each [gap] is something the AI could not know. */
export const GAPPY: Bi[] = [
  { en: 'Dear [who?],', bn: 'প্রিয় [কে?],' },
  { en: 'There will be a meeting about [topic?].', bn: '[বিষয়?] নিয়ে একটি সভা হবে।' },
  { en: 'It is on [day?] at [time?].', bn: 'সভাটি [দিন?], [সময়?]।' },
  { en: 'Best regards, [your name?]', bn: 'শুভেচ্ছান্তে, [আপনার নাম?]' },
];

/** What the AI would ask about each gap, in order. */
export const GAP_QUESTIONS: Bi[] = [
  { en: 'Who should come?', bn: 'কারা আসবেন?' },
  { en: 'What is the meeting about?', bn: 'সভাটি কী নিয়ে?' },
  { en: 'Which day is it?', bn: 'কোন দিন?' },
  { en: 'What time does it start?', bn: 'কয়টায় শুরু?' },
  { en: 'And who are you?', bn: 'আর আপনি কে?' },
];

/** The part named by `answer` is hidden until the learner identifies it. */
export const QUESTIONS: (Question & { answer: PromptPart; parts: Record<PromptPart, Bi> })[] = [
  {
    id: 'charter',
    name: { en: 'Citizen service request', bn: 'নাগরিক সেবার অনুরোধ' },
    parts: {
      role: { en: 'You help the service desk.', bn: 'তুমি সেবা ডেস্ককে সহায়তা করো।' },
      context: CHARTER_CONTEXT,
      task: CHARTER_TASK,
      format: CHARTER_FORMAT,
    },
    answer: 'context',
    why: {
      en: 'Name the exact charter row so the answer can be traced to its source.',
      bn: 'সঠিক চার্টারের সারি দিন, যাতে উত্তরের উৎস খুঁজে পাওয়া যায়।',
    },
  },
  {
    id: 'circular',
    name: { en: 'Current notice', bn: 'বর্তমান নোটিশ' },
    parts: {
      role: { en: 'You help the notice desk.', bn: 'তুমি নোটিশ তৈরিতে সহায়তা করো।' },
      context: {
        en: 'Use the current circular for dates and obligations.',
        bn: 'তারিখ ও বাধ্যবাধকতার জন্য বর্তমান পরিপত্র ব্যবহার করো।',
      },
      task: { en: 'Prepare a short notice for staff.', bn: 'কর্মীদের জন্য একটি ছোট নোটিশ লেখো।' },
      format: {
        en: 'Use only the layout of the older approved notice. Its dates belong to that example.',
        bn: 'পুরোনো অনুমোদিত নোটিশ থেকে শুধু কাঠামো নাও। তারিখগুলো সেই উদাহরণের জন্য ছিল।',
      },
    },
    answer: 'context',
    why: {
      en: 'Use the current circular for facts and the old notice only as a layout example.',
      bn: 'তথ্যের জন্য বর্তমান পরিপত্র ও কাঠামোর নমুনা হিসেবে পুরোনো নোটিশ ব্যবহার করুন।',
    },
  },
  {
    id: 'clinic',
    name: { en: 'At a clinic', bn: 'ক্লিনিকে' },
    parts: {
      role: { en: 'You are a clinic receptionist.', bn: 'তুমি একটি ক্লিনিকের রিসেপশনিস্ট।' },
      context: { en: 'The doctor is away on Tuesday.', bn: 'মঙ্গলবার ডাক্তার থাকবেন না।' },
      task: { en: 'Write a text message to our patients.', bn: 'আমাদের রোগীদের একটি এসএমএস লেখো।' },
      format: { en: 'Keep it under 30 words.', bn: '৩০ শব্দের মধ্যে রাখো।' },
    },
    answer: 'context',
    why: { en: 'Now the AI knows what happened.', bn: 'এখন এআই জানে কী ঘটেছে।' },
  },
  {
    id: 'shop',
    name: { en: 'At a furniture shop', bn: 'আসবাবের দোকানে' },
    parts: {
      role: { en: 'You work in customer service.', bn: 'তুমি গ্রাহকসেবায় কাজ করো।' },
      context: { en: 'A customer’s table is five days late.', bn: 'এক গ্রাহকের টেবিল পাঁচ দিন দেরি হয়েছে।' },
      task: { en: 'Write a reply that says sorry.', bn: 'দুঃখ প্রকাশ করে একটি উত্তর লেখো।' },
      format: { en: 'Be polite and use under 100 words.', bn: 'ভদ্র ভাষায়, ১০০ শব্দের মধ্যে রাখো।' },
    },
    answer: 'task',
    why: { en: 'Now the AI knows what to write.', bn: 'এখন এআই জানে কী লিখতে হবে।' },
  },
  {
    id: 'school',
    name: { en: 'At a school', bn: 'স্কুলে' },
    parts: {
      role: { en: 'You are a school office assistant.', bn: 'তুমি স্কুলের অফিস সহকারী।' },
      context: { en: 'Thursday is sports day, with no classes.', bn: 'বৃহস্পতিবার ক্রীড়া দিবস, ক্লাস হবে না।' },
      task: { en: 'Write a notice to parents.', bn: 'অভিভাবকদের জন্য একটি নোটিশ লেখো।' },
      format: { en: 'One short paragraph with a heading.', bn: 'শিরোনামসহ একটি ছোট অনুচ্ছেদ।' },
    },
    answer: 'format',
    why: { en: 'Now you will not get a full page.', bn: 'এখন আর পুরো এক পৃষ্ঠা লিখবে না।' },
  },
];

/** Examples the learner can start their own prompt from. */
export interface Starter {
  id: string;
  icon: IconId;
  name: Bi;
  parts: Record<PromptPart, Bi>;
}

export const STARTERS: Starter[] = [
  {
    id: 'charter',
    icon: 'report',
    name: { en: 'Citizen’s Charter', bn: 'সিটিজেন চার্টার' },
    parts: {
      role: { en: 'You help the service desk.', bn: 'তুমি সেবা ডেস্ককে সহায়তা করো।' },
      context: CHARTER_CONTEXT,
      task: CHARTER_TASK,
      format: CHARTER_FORMAT,
    },
  },
  {
    id: 'notice',
    icon: 'notice',
    name: { en: 'Notice', bn: 'নোটিশ' },
    parts: {
      role: { en: 'You are an office administrator.', bn: 'তুমি একজন অফিস প্রশাসক।' },
      context: {
        en: 'Use the current circular for facts: The online service will close on Sunday from 10 am to 2 pm for maintenance.',
        bn: 'বর্তমান পরিপত্র থেকে তথ্য নাও: রক্ষণাবেক্ষণের জন্য রবিবার সকাল ১০টা থেকে দুপুর ২টা পর্যন্ত অনলাইন সেবা বন্ধ থাকবে।',
      },
      task: { en: 'Write a notice to our customers.', bn: 'আমাদের গ্রাহকদের জন্য একটি নোটিশ লেখো।' },
      format: {
        en: 'Use the previous approved notice for layout only: heading, hours and reason. Use the current circular for dates. Write formally in fewer than 80 words.',
        bn: 'আগের অনুমোদিত নোটিশ থেকে শুধু কাঠামো নাও: শিরোনাম, সময় ও কারণ। তারিখের জন্য বর্তমান পরিপত্র ব্যবহার করো। আনুষ্ঠানিক ভাষায় ৮০ শব্দের কমে লেখো।',
      },
    },
  },
  {
    id: 'complaint',
    icon: 'reply',
    name: { en: 'Complaint reply', bn: 'অভিযোগের উত্তর' },
    parts: {
      role: { en: 'You work in customer service.', bn: 'তুমি গ্রাহকসেবায় কাজ করো।' },
      context: {
        en: 'A customer’s delivery is five days late.',
        bn: 'এক গ্রাহকের পণ্য পৌঁছাতে পাঁচ দিন দেরি হয়েছে।',
      },
      task: {
        en: 'Write a reply that says sorry and asks for the order number. Do not promise a date.',
        bn: 'দুঃখ প্রকাশ করে এবং অর্ডার নম্বর চেয়ে একটি উত্তর লেখো। কোনো তারিখের প্রতিশ্রুতি দিয়ো না।',
      },
      format: { en: 'Keep it polite and under 100 words.', bn: 'ভদ্র ভাষায়, ১০০ শব্দের মধ্যে রাখো।' },
    },
  },
  {
    id: 'request',
    icon: 'ask',
    name: { en: 'Request to a manager', bn: 'ব্যবস্থাপককে অনুরোধ' },
    parts: {
      role: { en: 'You are a team leader.', bn: 'তুমি একজন দলনেতা।' },
      context: {
        en: 'Our printer has broken down three times this month.',
        bn: 'এ মাসে আমাদের প্রিন্টার তিনবার নষ্ট হয়েছে।',
      },
      task: {
        en: 'Write an email asking my manager to approve a new one.',
        bn: 'নতুন প্রিন্টার অনুমোদনের অনুরোধ জানিয়ে আমার ব্যবস্থাপককে একটি ইমেইল লেখো।',
      },
      format: {
        en: 'Use three short paragraphs and a subject line.',
        bn: 'তিনটি ছোট অনুচ্ছেদ ও বিষয়ের লাইন রাখো।',
      },
    },
  },
];
