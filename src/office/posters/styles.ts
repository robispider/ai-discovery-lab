import type { Bi } from '../../i18n';

export type ArtStyleId = 'flat' | 'watercolor' | 'isometric' | 'lineart' | 'clay' | 'woodblock';
export type MoodId = 'fresh' | 'warm' | 'official' | 'mono';
export type LayoutId = 'top-space' | 'emblem' | 'split' | 'closeup';

export interface ArtStyle {
  id: ArtStyleId;
  name: Bi;
  bestFor: Bi;
  prompt: Bi;
  keyword: string;
}

export interface StyleMood {
  id: MoodId;
  name: Bi;
  prompt: Bi;
  keyword: string;
}

export interface StyleLayout {
  id: LayoutId;
  name: Bi;
  prompt: Bi;
  keyword: string;
}

export interface StyleCombo {
  id: string;
  name: Bi;
  style: ArtStyleId;
  mood: MoodId;
  layout: LayoutId;
  why: Bi;
}

export const DEFAULT_TOPIC: Bi = { en: 'Tree planting day', bn: 'বৃক্ষরোপণ দিবস' };

export const ART_STYLES: ArtStyle[] = [
  {
    id: 'flat',
    name: { en: 'Flat vector', bn: 'ফ্ল্যাট ভেক্টর' },
    bestFor: {
      en: 'Clean geometric shapes — great for public posters & social media.',
      bn: 'পরিষ্কার জ্যামিতিক আকার — সচেতনতা পোস্টার ও ফেসবুকের জন্য দারুণ।',
    },
    prompt: {
      en: 'flat vector illustration with clean geometric shapes',
      bn: 'পরিষ্কার জ্যামিতিক আকারের ফ্ল্যাট ভেক্টর ইলাস্ট্রেশন',
    },
    keyword: 'flat vector illustration',
  },
  {
    id: 'watercolor',
    name: { en: 'Watercolor', bn: 'জলরং' },
    bestFor: {
      en: 'Soft hand-painted washes — warm for invitations & community stories.',
      bn: 'নরম তুলির রঙের ছোঁয়া — আমন্ত্রণপত্র ও সাংস্কৃতিক কাজের জন্য মানানসই।',
    },
    prompt: {
      en: 'soft watercolor painting with gentle brush washes on textured paper',
      bn: 'কাগজের টেক্সচারে নরম তুলির জলরং চিত্র',
    },
    keyword: 'soft watercolor painting',
  },
  {
    id: 'isometric',
    name: { en: 'Isometric 3D', bn: 'আইসোমেট্রিক ৩ডি' },
    bestFor: {
      en: 'Neat angled 3D view — ideal for service guides, maps & infographics.',
      bn: 'কোণাকুণি ৩ডি দৃশ্য — সেবা গাইড, মানচিত্র ও ইনফোগ্রাফিকের জন্য সেরা।',
    },
    prompt: {
      en: 'clean isometric 3D diagram illustration with tidy angled shapes',
      bn: 'পরিচ্ছন্ন আইসোমেট্রিক ৩ডি ডায়াগ্রাম ইলাস্ট্রেশন',
    },
    keyword: 'clean isometric 3D',
  },
  {
    id: 'lineart',
    name: { en: 'Ink line art', bn: 'লাইন আর্ট' },
    bestFor: {
      en: 'Crisp outlines, minimal fill — prints sharply on B&W office copiers.',
      bn: 'স্পষ্ট কালির রেখা — সাদাকালো অফিস প্রিন্টার ও ফটোকপিতে ঝকঝকে আসে।',
    },
    prompt: {
      en: 'minimal ink line art with crisp outlines and light crosshatching',
      bn: 'স্পষ্ট আউটলাইন ও হালকা শেডিংসহ মিনিমাল কলম লাইন আর্ট',
    },
    keyword: 'minimal ink line art',
  },
  {
    id: 'clay',
    name: { en: '3D soft clay', bn: '৩ডি সফট ক্লে' },
    bestFor: {
      en: 'Friendly rounded 3D forms — great for training slides & digital services.',
      bn: 'গোলগাল নরম ৩ডি রূপ — প্রশিক্ষণ স্লাইড ও ডিজিটাল সেবার জন্য আকর্ষণীয়।',
    },
    prompt: {
      en: 'playful 3D clay illustration with rounded soft shapes and gentle studio light',
      bn: 'নরম স্টুডিও আলোয় গোলগাল ৩ডি ক্লে ইলাস্ট্রেশন',
    },
    keyword: 'soft 3D clay render',
  },
  {
    id: 'woodblock',
    name: { en: 'Folk print', bn: 'লোকশিল্প প্রিন্ট' },
    bestFor: {
      en: 'Carved borders & bold motifs — festive for national days & local fairs.',
      bn: 'খোদাই করা বর্ডার ও নকশা — জাতীয় দিবস ও স্থানীয় উৎসবের জন্য দারুণ।',
    },
    prompt: {
      en: 'traditional folk woodblock print with carved border motifs and textured ink',
      bn: 'খোদাই করা বর্ডার ও ঐতিহ্যবাহী নকশাসহ লোকশিল্প উডব্লক প্রিন্ট',
    },
    keyword: 'folk woodblock print',
  },
];

export const MOODS: StyleMood[] = [
  {
    id: 'fresh',
    name: { en: 'Fresh civic', bn: 'সতেজ নাগরিক' },
    prompt: {
      en: 'fresh teal and leaf-green colours in bright daylight',
      bn: 'উজ্জ্বল দিনের আলোয় সতেজ টিল ও পাতা-সবুজ রং',
    },
    keyword: 'fresh teal & green daylight',
  },
  {
    id: 'warm',
    name: { en: 'Warm sunset', bn: 'উষ্ণ সোনালি' },
    prompt: {
      en: 'warm golden sunset amber and coral colours',
      bn: 'উষ্ণ সোনালি সূর্যাস্ত ও প্রবাল রং',
    },
    keyword: 'warm golden sunset palette',
  },
  {
    id: 'official',
    name: { en: 'Official navy', bn: 'আনুষ্ঠানিক নীল' },
    prompt: {
      en: 'official deep navy blue and crisp white palette',
      bn: 'আনুষ্ঠানিক গাঢ় নীল ও পরিষ্কার সাদা রং',
    },
    keyword: 'official navy & white palette',
  },
  {
    id: 'mono',
    name: { en: 'Print ink', bn: 'সাদাকালো কালি' },
    prompt: {
      en: 'high-contrast monochrome ink palette ready for black-and-white printing',
      bn: 'সাদাকালো প্রিন্টের উপযোগী উচ্চ-কনট্রাস্ট কালির রং',
    },
    keyword: 'high-contrast monochrome ink',
  },
];

export const LAYOUTS: StyleLayout[] = [
  {
    id: 'top-space',
    name: { en: 'Top space', bn: 'উপরে ফাঁকা' },
    prompt: {
      en: 'tall poster layout with clean empty space at the top for a title',
      bn: 'লম্বা পোস্টার বিন্যাস, শিরোনাম বসানোর জন্য উপরে পরিষ্কার ফাঁকা জায়গা',
    },
    keyword: 'empty top space for title',
  },
  {
    id: 'emblem',
    name: { en: 'Badge', bn: 'মাঝখানে প্রতীক' },
    prompt: {
      en: 'centered circular emblem composition with balanced margins',
      bn: 'চারপাশে সমান মার্জিনসহ মাঝখানে বৃত্তাকার প্রতীক বিন্যাস',
    },
    keyword: 'centered emblem layout',
  },
  {
    id: 'split',
    name: { en: 'Side banner', bn: 'পাশে ফাঁকা' },
    prompt: {
      en: 'wide banner with artwork on the right and open space on the left for text',
      bn: 'চওড়া ব্যানার, ডানদিকে ছবি আর বামদিকে লেখার জন্য ফাঁকা জায়গা',
    },
    keyword: 'wide split banner layout',
  },
  {
    id: 'closeup',
    name: { en: 'Close-up', bn: 'কাছের দৃশ্য' },
    prompt: {
      en: 'close-up focal composition filling the frame',
      bn: 'ফ্রেমজুড়ে মূল বিষয়ের কাছের দৃশ্য',
    },
    keyword: 'close-up hero framing',
  },
];

export const STYLE_COMBOS: StyleCombo[] = [
  {
    id: 'campaign',
    name: { en: 'Awareness poster', bn: 'সচেতনতা পোস্টার' },
    style: 'flat',
    mood: 'fresh',
    layout: 'top-space',
    why: {
      en: 'Clean shapes catch attention fast, and the empty top lets you add exact dates in Canva or PowerPoint.',
      bn: 'পরিষ্কার আকার দ্রুত নজর কাড়ে, আর উপরের ফাঁকা জায়গায় Canva বা PowerPoint-এ সঠিক তারিখ বসানো যায়।',
    },
  },
  {
    id: 'invite',
    name: { en: 'Cultural invite', bn: 'সাংস্কৃতিক আমন্ত্রণ' },
    style: 'watercolor',
    mood: 'warm',
    layout: 'emblem',
    why: {
      en: 'Warm watercolor inside a centered badge feels welcoming and personal for cards and greetings.',
      bn: 'বৃত্তাকার প্রতীকের ভেতর উষ্ণ জলরং আমন্ত্রণপত্র ও শুভেচ্ছা কার্ডে আন্তরিক আবহ আনে।',
    },
  },
  {
    id: 'infographic',
    name: { en: 'Service guide', bn: 'সেবা গাইড' },
    style: 'isometric',
    mood: 'official',
    layout: 'split',
    why: {
      en: 'Isometric 3D in official navy looks trustworthy and leaves a tidy left column for service steps.',
      bn: 'আনুষ্ঠানিক নীলে আইসোমেট্রিক ৩ডি নির্ভরযোগ্য দেখায় এবং বামপাশে সেবার ধাপ লেখার জায়গা রাখে।',
    },
  },
  {
    id: 'handout',
    name: { en: 'B&W handout', bn: 'সাদাকালো হ্যান্ডআউট' },
    style: 'lineart',
    mood: 'mono',
    layout: 'top-space',
    why: {
      en: 'Crisp ink lines stay sharp after black-and-white office photocopying with no muddy grey patches.',
      bn: 'স্পষ্ট কালির রেখা সাদাকালো অফিস ফটোকপিতেও ঝাপসা না হয়ে পরিষ্কার থাকে।',
    },
  },
  {
    id: 'slide',
    name: { en: 'Training slide', bn: 'প্রশিক্ষণ স্লাইড' },
    style: 'clay',
    mood: 'fresh',
    layout: 'split',
    why: {
      en: 'Soft 3D clay feels modern and friendly beside presentation bullet points on a wide screen.',
      bn: 'চওড়া স্লাইডে বুলেট পয়েন্টের পাশে নরম ৩ডি ক্লে আধুনিক ও সহজবোধ্য দেখায়।',
    },
  },
  {
    id: 'festival',
    name: { en: 'Festival banner', bn: 'উৎসব ব্যানার' },
    style: 'woodblock',
    mood: 'warm',
    layout: 'closeup',
    why: {
      en: 'Carved folk motifs and sunset colours bring heritage character to national days and local fairs.',
      bn: 'খোদাই করা লোকশিল্প ও সূর্যাস্তের রং জাতীয় দিবস ও স্থানীয় মেলায় ঐতিহ্যের আবহ আনে।',
    },
  },
];

export function buildStylePrompt({
  topic,
  style,
  mood,
  layout,
  lang,
}: {
  topic: string;
  style: ArtStyle;
  mood: StyleMood;
  layout: StyleLayout;
  lang: 'en' | 'bn';
}): string {
  const cleanTopic = topic.trim() || DEFAULT_TOPIC[lang];
  if (lang === 'bn') {
    return `“${cleanTopic}” বিষয়ের জন্য একটি ${style.prompt.bn} বানাও। ${mood.prompt.bn} ব্যবহার করো। ${layout.prompt.bn} রাখো। ছবির ভেতরে কোনো লেখা বা অক্ষর দিও না।`;
  }
  return `Create a ${style.prompt.en} for “${cleanTopic}”. Use ${mood.prompt.en}. Use a ${layout.prompt.en}. Do not include any text or letters in the image.`;
}

export function getComboAdvice(style: ArtStyleId, mood: MoodId, layout: LayoutId): { tone: 'good' | 'tip'; text: Bi } {
  const preset = STYLE_COMBOS.find((c) => c.style === style && c.mood === mood && c.layout === layout);
  if (preset) return { tone: 'good', text: preset.why };

  if (style === 'watercolor' && mood === 'mono') {
    return {
      tone: 'tip',
      text: {
        en: 'Tip: soft watercolor washes can look faded on B&W copiers — try Ink line art for printing, or Warm sunset for watercolor.',
        bn: 'টিপস: সাদাকালো ফটোকপিতে জলরং ফিকে হয়ে যেতে পারে — প্রিন্টের জন্য লাইন আর্ট, বা জলরঙের সাথে উষ্ণ সোনালি রং বেছে নিন।',
      },
    };
  }
  if (style === 'clay' && mood === 'mono') {
    return {
      tone: 'tip',
      text: {
        en: 'Tip: 3D soft clay shines best with soft colour shading — try Fresh civic or Warm sunset so the rounded depth stands out.',
        bn: 'টিপস: ৩ডি ক্লে রঙের আলোছায়ায় সবচেয়ে ভালো ফুটে ওঠে — গভীরতা বোঝাতে সতেজ নাগরিক বা উষ্ণ সোনালি রং চেষ্টা করুন।',
      },
    };
  }
  if (style === 'lineart' && mood === 'mono') {
    return {
      tone: 'good',
      text: {
        en: 'Photocopy-safe combo: crisp ink outlines stay legible on office printers and forms.',
        bn: 'ফটোকপি-বান্ধব সমন্বয়: স্পষ্ট কালির রেখা অফিসের প্রিন্টার ও ফর্মে একদম পরিষ্কার আসে।',
      },
    };
  }
  if (layout === 'closeup') {
    return {
      tone: 'tip',
      text: {
        en: 'Close-ups fill the frame nicely for covers. Place your title in a separate caption or solid bar so it stays easy to read.',
        bn: 'কাছের দৃশ্য কভারের জন্য দারুণ। লেখা স্পষ্ট রাখতে শিরোনাম আলাদা ক্যাপশনে বা নিরেট বারে বসান।',
      },
    };
  }
  return {
    tone: 'good',
    text: {
      en: 'Great custom mix: you named the medium, colour mood and framing — and asked for no AI text inside the picture.',
      bn: 'চমৎকার সমন্বয়: আপনি স্টাইল, রঙের আবহ ও বিন্যাস স্পষ্ট বলেছেন — আর ছবিতে এআই লেখা বাদ রেখেছেন।',
    },
  };
}
