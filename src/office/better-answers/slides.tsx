import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Face, type IconId, type Look, type Mood } from '../art';
import { Choices, CopyPrompt, Quiz, Recall, Says, type Option, type Question } from '../kit';
import './better-answers.css';

interface Choice {
  id: string;
  icon: IconId;
  name: Bi;
}

/* ---------- One email, many shapes ---------- */
const SESSIONS: { name: Bi; day: Bi; time: Bi }[] = [
  {
    name: { en: 'Excel', bn: 'এক্সেল' },
    day: { en: 'Monday', bn: 'সোমবার' },
    time: { en: '10 am', bn: 'সকাল ১০টা' },
  },
  {
    name: { en: 'Email safety', bn: 'ইমেইল নিরাপত্তা' },
    day: { en: 'Tuesday', bn: 'মঙ্গলবার' },
    time: { en: '2 pm', bn: 'দুপুর ২টা' },
  },
  {
    name: { en: 'First aid', bn: 'প্রাথমিক চিকিৎসা' },
    day: { en: 'Thursday', bn: 'বৃহস্পতিবার' },
    time: { en: '11 am', bn: 'সকাল ১১টা' },
  },
];

/** The sentence around the sessions, for each tone: long and short. */
const WORDS: Record<string, { hello: Bi; start: [Bi, Bi]; end: [Bi, Bi] }> = {
  friendly: {
    hello: { en: 'Hi everyone,', bn: 'সবাইকে শুভেচ্ছা,' },
    start: [
      {
        en: 'I hope you are all having a wonderful week! I am so excited to share some great news about next week’s training, which will be fun and useful for us all.',
        bn: 'আশা করি সবার সপ্তাহ খুব ভালো কাটছে! আগামী সপ্তাহের প্রশিক্ষণ নিয়ে একটি দারুণ খবর জানাতে পেরে আমি আনন্দিত, যা সবার কাজে লাগবে।',
      },
      { en: 'Here is next week’s training:', bn: 'আগামী সপ্তাহের প্রশিক্ষণ:' },
    ],
    end: [
      {
        en: 'We really hope to see you there. It will not be the same without you!',
        bn: 'আপনাদের সঙ্গে দেখা হবে, এই আশায় রইলাম। আপনাকে ছাড়া আয়োজন অসম্পূর্ণ!',
      },
      { en: 'See you there!', bn: 'দেখা হবে!' },
    ],
  },
  formal: {
    hello: { en: 'Dear colleagues,', bn: 'প্রিয় সহকর্মীবৃন্দ,' },
    start: [
      {
        en: 'I am writing to inform you about the training sessions planned for next week. They are intended to support all staff in their daily duties.',
        bn: 'আগামী সপ্তাহের নির্ধারিত প্রশিক্ষণ সম্পর্কে আপনাদের অবহিত করছি। দৈনন্দিন দায়িত্ব পালনে সকল কর্মীকে সহায়তা করাই এর উদ্দেশ্য।',
      },
      { en: 'Please note next week’s training:', bn: 'আগামী সপ্তাহের প্রশিক্ষণসূচি:' },
    ],
    end: [
      {
        en: 'Your attendance at all three sessions would be greatly appreciated.',
        bn: 'তিনটি প্রশিক্ষণেই আপনাদের উপস্থিতি একান্ত কাম্য।',
      },
      { en: 'Thank you.', bn: 'ধন্যবাদ।' },
    ],
  },
};

function Sessions({ shape }: { shape: string }) {
  const { bi, pick } = useT();
  if (shape === 'table') {
    return (
      <div className="office-answer">
        <table>
          <tbody>
            {SESSIONS.map((s) => (
              <tr key={s.name.en}>
                <th>{pick(s.name)}</th>
                <td>{pick(s.day)}</td>
                <td>{pick(s.time)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (shape === 'list') {
    return (
      <ul className="office-list">
        {SESSIONS.map((s) => (
          <li key={s.name.en}>
            {pick(s.name)}: {pick(s.day)}, {pick(s.time)}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      {bi(
        'Excel is on Monday at 10 am, email safety is on Tuesday at 2 pm, and first aid is on Thursday at 11 am.',
        'সোমবার সকাল ১০টায় এক্সেল, মঙ্গলবার দুপুর ২টায় ইমেইল নিরাপত্তা, আর বৃহস্পতিবার সকাল ১১টায় প্রাথমিক চিকিৎসা।',
      )}
    </p>
  );
}

function Email({ length, tone, shape }: { length: string; tone: string; shape: string }) {
  const { pick } = useT();
  const words = WORDS[tone];
  const short = length === 'short' ? 1 : 0;
  return (
    <div className="office-paper ba-email">
      <p key={tone}>{pick(words.hello)}</p>
      <p key={`start-${tone}${short}`}>{pick(words.start[short])}</p>
      <Sessions key={shape} shape={shape} />
      <p key={`end-${tone}${short}`}>{pick(words.end[short])}</p>
    </div>
  );
}

/* ---------- 1. The first answer is too long ---------- */
const MOVES: (Choice & { mood: Mood; says: Bi })[] = [
  {
    id: 'send',
    icon: 'reply',
    name: { en: 'Send it anyway', bn: 'এভাবেই পাঠাই' },
    mood: 'angry',
    says: { en: 'So many words! I stopped reading.', bn: 'এত কথা! পড়াই ছেড়ে দিয়েছি।' },
  },
  {
    id: 'self',
    icon: 'pen',
    name: { en: 'Write it all myself', bn: 'পুরোটা নিজে লিখি' },
    mood: 'flat',
    says: { en: 'I am still waiting for your email.', bn: 'আপনার ইমেইলের অপেক্ষায় আছি।' },
  },
  {
    id: 'ask',
    icon: 'short',
    name: { en: 'Ask the AI: “Make it shorter.”', bn: 'এআইকে বলি, “ছোট করো।”' },
    mood: 'happy',
    says: { en: 'Clear! See you on Monday.', bn: 'পরিষ্কার! সোমবার দেখা হবে।' },
  },
];

export function FirstAnswer() {
  const { bi, pick } = useT();
  const [move, setMove] = useState<(typeof MOVES)[number]>();
  const asked = move?.id === 'ask';
  return (
    <>
      <Email length={asked ? 'short' : 'long'} tone="friendly" shape={asked ? 'list' : 'text'} />
      <Card className="ba-reader">
        <Says look="glasses" color="var(--c3)" mood={move?.mood ?? 'flat'}>
          {move ? pick(move.says) : bi('When is the Excel training?', 'এক্সেল প্রশিক্ষণ কবে?')}
        </Says>
        <Choices
          look="stack"
          label={bi('What you can do', 'আপনি যা করতে পারেন')}
          items={MOVES}
          value={move}
          onPick={setMove}
        />
      </Card>
    </>
  );
}

/* ---------- 2. Settings ---------- */

/** The first option of each setting is how the AI wrote it. `ask` is what to type for the others. */
const SETTINGS: { id: 'length' | 'tone' | 'shape'; name: Bi; options: (Choice & { ask?: Bi })[] }[] = [
  {
    id: 'length',
    name: { en: 'Length', bn: 'দৈর্ঘ্য' },
    options: [
      { id: 'long', icon: 'long', name: { en: 'Long', bn: 'লম্বা' } },
      {
        id: 'short',
        icon: 'short',
        name: { en: 'Short', bn: 'ছোট' },
        ask: { en: 'Make it shorter.', bn: 'ছোট করো।' },
      },
    ],
  },
  {
    id: 'tone',
    name: { en: 'Tone', bn: 'ভাষা' },
    options: [
      { id: 'friendly', icon: 'smile', name: { en: 'Friendly', bn: 'আন্তরিক' } },
      {
        id: 'formal',
        icon: 'tie',
        name: { en: 'Formal', bn: 'আনুষ্ঠানিক' },
        ask: { en: 'Make it more formal.', bn: 'আরও আনুষ্ঠানিক করো।' },
      },
    ],
  },
  {
    id: 'shape',
    name: { en: 'Shape', bn: 'আকার' },
    options: [
      { id: 'text', icon: 'words', name: { en: 'Text', bn: 'লেখা' } },
      {
        id: 'list',
        icon: 'list',
        name: { en: 'List', bn: 'তালিকা' },
        ask: { en: 'Use a list.', bn: 'তালিকা আকারে দাও।' },
      },
      {
        id: 'table',
        icon: 'table',
        name: { en: 'Table', bn: 'টেবিল' },
        ask: { en: 'Put it in a table.', bn: 'টেবিল আকারে দাও।' },
      },
    ],
  },
];

export function FollowUp() {
  const { bi, pick } = useT();
  const [set, setSet] = useState({ length: 'long', tone: 'friendly', shape: 'text' });
  const chosen = SETTINGS.map((s) => s.options.find((o) => o.id === set[s.id]));
  const typed = chosen.flatMap((o) => (o?.ask ? [pick(o.ask)] : []));
  return (
    <>
      <Card className="ba-desk">
        {SETTINGS.map((s, i) => (
          <div key={s.id} className="ba-set">
            <b>{pick(s.name)}</b>
            <Choices
              label={pick(s.name)}
              items={s.options}
              value={chosen[i]}
              onPick={(o) => setSet({ ...set, [s.id]: o.id })}
            />
          </div>
        ))}
        <div className="ba-typed" role="status">
          <b>{bi('What you type:', 'আপনি যা লেখেন:')}</b>
          {typed.map((ask) => (
            <p key={ask} className="office-prompt office-pop">
              {ask}
            </p>
          ))}
        </div>
      </Card>
      <Email {...set} />
    </>
  );
}

/* ---------- 3. Unhappy readers ---------- */
const FIXES: Option[] = [
  { id: 'formal', icon: 'tie', name: { en: 'Make it more formal', bn: 'আরও আনুষ্ঠানিক করো' } },
  { id: 'simple', icon: 'smile', name: { en: 'Use simple words', bn: 'সহজ শব্দে লেখো' } },
  { id: 'table', icon: 'table', name: { en: 'Put it in a table', bn: 'টেবিল আকারে দাও' } },
  { id: 'longer', icon: 'long', name: { en: 'Make it longer', bn: 'আরও লম্বা করো' } },
];

const MEMO_FIXES: Option[] = [
  { id: 'short', icon: 'short', name: { en: 'Make it shorter', bn: 'আরও ছোট করো' } },
  {
    id: 'keep',
    icon: 'check',
    name: {
      en: 'Shorten it and keep the memo number, date and deadline',
      bn: 'স্মারক নম্বর, তারিখ ও সময়সীমা রেখে ছোট করো',
    },
  },
];

const PRICES: Bi[][] = [
  [
    { en: '', bn: '' },
    { en: 'Paper', bn: 'কাগজ' },
    { en: 'Ink', bn: 'কালি' },
  ],
  [
    { en: 'Shop A', bn: 'দোকান ক' },
    { en: '500', bn: '৫০০' },
    { en: '900', bn: '৯০০' },
  ],
  [
    { en: 'Shop B', bn: 'দোকান খ' },
    { en: '480', bn: '৪৮০' },
    { en: '950', bn: '৯৫০' },
  ],
];

/** `fixed` is the draft after the right request; without it, the prices become a table. */
const READERS: (Question & { look: Look; color: string; draft: Bi; fixed?: Bi; tooShort?: Bi })[] = [
  {
    id: 'boss',
    look: 'glasses',
    color: 'var(--c3)',
    name: { en: 'The director', bn: 'পরিচালক' },
    draft: {
      en: 'Hey boss! Can’t make it Friday, sorry! Catch you Monday?',
      bn: 'কী খবর বস! শুক্রবার আসতে পারছি না, সরি! সোমবার দেখা হবে?',
    },
    fixed: {
      en: 'Dear Director, I am sorry that I cannot attend on Friday. Could we meet on Monday?',
      bn: 'মাননীয় পরিচালক, শুক্রবার উপস্থিত থাকতে পারছি না বলে দুঃখিত। সোমবার কি সাক্ষাৎ সম্ভব?',
    },
    answer: 'formal',
    why: { en: 'Now it suits a director.', bn: 'এখন ভাষাটি পরিচালকের জন্য মানানসই।' },
  },
  {
    id: 'notice',
    look: 'long',
    color: 'var(--c4)',
    name: { en: 'A customer', bn: 'একজন গ্রাহক' },
    draft: {
      en: 'Owing to unforeseen operational contingencies, service provision is temporarily suspended.',
      bn: 'অনিবার্য পরিচালনগত প্রতিবন্ধকতাহেতু সেবা প্রদান কার্যক্রম সাময়িকভাবে স্থগিত।',
    },
    fixed: { en: 'We are closed today.', bn: 'আজ আমাদের সেবা বন্ধ।' },
    answer: 'simple',
    why: { en: 'Four words say it all.', bn: 'অল্প কথাতেই সব বলা হলো।' },
  },
  {
    id: 'prices',
    look: 'short',
    color: 'var(--c1)',
    name: { en: 'The buyer', bn: 'ক্রয় কর্মকর্তা' },
    draft: {
      en: 'Paper costs 500 at Shop A and 480 at Shop B. Ink costs 900 at Shop A and 950 at Shop B.',
      bn: 'কাগজ দোকান ক-তে ৫০০, দোকান খ-তে ৪৮০। কালি দোকান ক-তে ৯০০, দোকান খ-তে ৯৫০।',
    },
    answer: 'table',
    why: { en: 'Now the prices are easy to compare.', bn: 'এখন দাম তুলনা করা সহজ।' },
  },
  {
    id: 'memo',
    look: 'glasses',
    color: 'var(--c2)',
    name: { en: 'A memo for staff', bn: 'কর্মীদের জন্য স্মারক' },
    draft: {
      en: 'Memo 24, issued 4 February. All units are requested to send their monthly service totals to the Planning Desk by 12 February. Please submit one consolidated return per unit to help the desk combine the figures.',
      bn: '৪ ফেব্রুয়ারির ২৪ নম্বর স্মারক। সব শাখাকে ১২ ফেব্রুয়ারির মধ্যে পরিকল্পনা ডেস্কে মাসিক সেবার মোট সংখ্যা পাঠানোর অনুরোধ করা হলো। তথ্য একত্র করার সুবিধার জন্য প্রতি শাখা একটি সমন্বিত প্রতিবেদন পাঠাবে।',
    },
    tooShort: {
      en: 'Please send your service totals to the Planning Desk.',
      bn: 'সেবার মোট সংখ্যা পরিকল্পনা ডেস্কে পাঠান।',
    },
    fixed: {
      en: 'Memo 24, 4 February. Please send one consolidated return of monthly service totals per unit to the Planning Desk by 12 February.',
      bn: 'স্মারক ২৪, ৪ ফেব্রুয়ারি। প্রতিটি শাখা ১২ ফেব্রুয়ারির মধ্যে পরিকল্পনা ডেস্কে মাসিক সেবার মোট সংখ্যার একটি সমন্বিত প্রতিবেদন পাঠাবে।',
    },
    options: MEMO_FIXES,
    answer: 'keep',
    why: {
      en: 'The shorter memo keeps number 24, the 4 February issue date and the 12 February deadline.',
      bn: 'ছোট স্মারকেও ২৪ নম্বর, ৪ ফেব্রুয়ারির জারির তারিখ ও ১২ ফেব্রুয়ারির সময়সীমা আছে।',
    },
  },
];

export function FixDraft() {
  const { pick } = useT();
  return (
    <Quiz
      questions={READERS}
      options={FIXES}
      ask={{ en: 'What do you ask the AI?', bn: 'এআইকে কী বলবেন?' }}
      retry={{
        en: 'Look at the draft and try a more specific request.',
        bn: 'খসড়াটি দেখে আরও নির্দিষ্ট নির্দেশ দিন।',
      }}
      scene={({ look, color, draft, fixed, tooShort, answer }, choice) => {
        const right = choice === answer;
        const revision = right ? fixed : choice === 'short' ? tooShort : undefined;
        return (
          <div className="ba-draft">
            <div className="office-paper" key={String(right)}>
              {right && !fixed ? (
                <div className="office-answer office-pop">
                  <table>
                    <tbody>
                      {PRICES.map((row) => (
                        <tr key={row[0].en}>
                          {row.map((cell) => (
                            <td key={cell.en}>{pick(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className={revision ? 'office-pop' : undefined}>{pick(revision ?? draft)}</p>
              )}
            </div>
            <Face look={look} color={color} mood={right ? 'happy' : choice ? 'angry' : 'flat'} />
          </div>
        );
      }}
    />
  );
}

/* ---------- 4. Three ways to ask ---------- */
const WAYS: Choice[] = [
  { id: 'direct', icon: 'ask', name: { en: 'Just ask', bn: 'সরাসরি চান' } },
  { id: 'example', icon: 'paste', name: { en: 'Give an example', bn: 'উদাহরণ দিন' } },
  { id: 'steps', icon: 'list', name: { en: 'Plan first', bn: 'আগে পরিকল্পনা' } },
];

const TASK: Bi = {
  en: 'Write a reply to a customer who says the shop was closed on Saturday.',
  bn: 'এক গ্রাহক জানিয়েছেন শনিবার দোকান বন্ধ ছিল। তাঁকে একটি উত্তর লেখো।',
};
const SAMPLE: Bi = {
  en: 'Thank you for telling us. We are sorry about the wait, and we will put it right.',
  bn: 'জানানোর জন্য ধন্যবাদ। অপেক্ষার জন্য আমরা দুঃখিত, আমরা বিষয়টি ঠিক করব।',
};

export function ThreeWays() {
  const { bi, pick } = useT();
  const [way, setWay] = useState(WAYS[0]);
  const [task, setTask] = useState<string | null>(null);
  const [sample, setSample] = useState<string | null>(null);
  const taskText = (task ?? pick(TASK)).trim();
  const sampleText = (sample ?? pick(SAMPLE)).trim();
  const extra =
    way.id === 'example' && sampleText
      ? bi(`Write it in the same style as this: “${sampleText}”`, `এই লেখার মতো করে লেখো: “${sampleText}”`)
      : way.id === 'steps'
        ? bi(
            'First list the points you will cover. Wait for my reply before you write it.',
            'আগে কোন কোন বিষয় লিখবে তার তালিকা দাও। লেখার আগে আমার উত্তরের অপেক্ষা করো।',
          )
        : '';
  return (
    <>
      <Card>
        <Choices
          look="tiles"
          label={bi('Ways to ask', 'চাওয়ার উপায়')}
          items={WAYS}
          value={way}
          onPick={setWay}
        />
        <div className="office-fields">
          <label>
            <b>{bi('What you need', 'আপনার যা দরকার')}</b>
            <textarea rows={3} value={task ?? pick(TASK)} onChange={(e) => setTask(e.target.value)} />
          </label>
          {way.id === 'example' && (
            <label>
              <b>{bi('A text you like', 'আপনার পছন্দের একটি লেখা')}</b>
              <textarea rows={3} value={sample ?? pick(SAMPLE)} onChange={(e) => setSample(e.target.value)} />
            </label>
          )}
        </div>
      </Card>
      <CopyPrompt text={taskText && `${taskText} ${extra}`.trim()} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'pen',
          word: { en: 'Draft', bn: 'খসড়া' },
          text: { en: 'The first answer is only a start.', bn: 'প্রথম উত্তরটি কেবল শুরু।' },
        },
        {
          icon: 'ask',
          word: { en: 'Ask again', bn: 'আবার বলুন' },
          text: { en: 'Say what to change, in the same chat.', bn: 'কী বদলাতে হবে, একই চ্যাটে বলুন।' },
        },
        {
          icon: 'check',
          word: { en: 'Check', bn: 'যাচাই' },
          text: { en: 'See that the facts did not change.', bn: 'দেখুন তথ্য বদলে যায়নি তো।' },
        },
      ]}
    />
  );
}
