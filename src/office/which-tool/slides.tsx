import { useState, type ReactNode } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Robot, type IconId, type Look } from '../art';
import { Choices, CopyPrompt, Quiz, Recall, Says, type Option, type Question } from '../kit';
import './which-tool.css';

const same = (name: string): Bi => ({ en: name, bn: name });

/* ---------- 1. One message, four assistants ---------- */
const ASSISTANTS: { name: string; color: string; reply: Bi }[] = [
  {
    name: 'ChatGPT',
    color: 'var(--c1)',
    reply: { en: 'We are sorry your parcel is late.', bn: 'পার্সেল দেরি হওয়ায় আমরা দুঃখিত।' },
  },
  {
    name: 'Gemini',
    color: 'var(--c5)',
    reply: { en: 'Sorry for the delay with your parcel.', bn: 'আপনার পার্সেলে দেরির জন্য দুঃখিত।' },
  },
  {
    name: 'Copilot',
    color: 'var(--c3)',
    reply: { en: 'We apologise for the late delivery.', bn: 'দেরিতে পৌঁছানোর জন্য ক্ষমা চাইছি।' },
  },
  {
    name: 'Claude',
    color: 'var(--c2)',
    reply: { en: 'We are sorry you are still waiting.', bn: 'আপনাকে অপেক্ষা করানোয় আমরা দুঃখিত।' },
  },
];

export function AnyOfThem() {
  const { t, bi, pick } = useT();
  const [asked, setAsked] = useState<string[]>([]);
  return (
    <Card className="wt-ask">
      <p className="office-prompt office-big">
        {bi(
          'Say sorry to a customer whose parcel is late.',
          'পার্সেল দেরি হয়েছে, গ্রাহকের কাছে দুঃখ প্রকাশ করো।',
        )}
      </p>
      <div className="wt-four">
        {ASSISTANTS.map(({ name, color, reply }) => {
          const on = asked.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => !on && setAsked([...asked, name])}
              style={{ borderColor: on ? color : undefined }}
            >
              <span className="wt-reply">
                {on && <span className="office-say office-pop">{pick(reply)}</span>}
              </span>
              <Robot mood={on ? 'happy' : 'flat'} color={color} />
              <b>{name}</b>
            </button>
          );
        })}
      </div>
      <p role="status" className="office-big">
        {asked.length === ASSISTANTS.length ? (
          <b>
            {bi(
              'All four can do it. Use the one your office allows.',
              'চারটিই পারে। অফিস যেটির অনুমতি দেয়, সেটি নিন।',
            )}
          </b>
        ) : (
          bi('Tap each one. Which is best?', 'প্রতিটিতে চাপ দিন। কোনটি সেরা?')
        )}
      </p>
      <p className="muted office-note">{t('office.example')}</p>
    </Card>
  );
}

/* ---------- 2. What each tool gives you ---------- */

/** Lines of writing; the last one is shorter. */
const lines = (x: number, ys: number[], width: number) =>
  ys.map((y, i) => `M${x} ${y}h${i === ys.length - 1 ? width * 0.6 : width}`).join('');

/** What comes out of the tool, drawn. */
const RESULTS: Record<string, ReactNode> = {
  write: (
    <>
      <path d="M75 8h90v124H75z" fill="var(--card)" />
      <path d="M87 24h36" stroke="var(--accent)" strokeWidth="6" />
      <path d={lines(87, [42, 54, 66, 78, 90], 66)} stroke="var(--line-strong)" strokeWidth="4" />
      <path d="M87 116c8-14 10 8 18-4s8 6 20-2" fill="none" strokeWidth="2.5" />
    </>
  ),
  files: (
    <>
      <path d="M30 16h70v108H30z" fill="var(--card)" />
      <path d={lines(40, [32, 44, 80, 92, 104], 50)} stroke="var(--line-strong)" strokeWidth="4" />
      <path d="M38 62h54" stroke="var(--warn)" strokeWidth="12" opacity="0.45" />
      <path d="M96 62h34" fill="none" stroke="var(--warn)" strokeWidth="3" strokeDasharray="5 5" />
      <path d="M132 34h84v50h-50l-14 14V84h-20z" fill="var(--accent-soft)" />
      <path d={lines(144, [50, 64], 60)} strokeWidth="4" />
    </>
  ),
  excel: (
    <>
      <path d="M50 12h140v26H50z" fill="var(--accent-soft)" />
      <text x="60" y="31" fontSize="16">
        =SUM(B1:B3)
      </text>
      <path d="M50 46h140v84H50zM50 67h140M50 88h140M50 109h140M120 46v84" fill="var(--card)" />
      <path d="M121 110h68v19h-68z" fill="var(--congested)" stroke="none" />
      <path d="M134 57h24M134 78h32M134 99h20M134 120h40M62 57h40M62 78h30M62 99h36" strokeWidth="4" />
    </>
  ),
  poster: (
    <>
      <path d="M72 6h96v128H72z" fill="var(--congested)" />
      <path d="M86 26h68M98 40h44" strokeWidth="7" />
      <circle cx="152" cy="64" r="9" fill="var(--warn)" stroke="none" />
      <path d="M72 134v-26q48-24 96 0v26z" fill="var(--c7)" />
      <path d="M112 108V88" strokeWidth="6" />
      <circle cx="112" cy="74" r="20" fill="var(--c1)" />
    </>
  ),
  voice: (
    <>
      <circle cx="46" cy="70" r="30" fill="var(--accent)" />
      <path d="M38 54v32l24-16z" fill="var(--card)" stroke="none" />
      <path
        d="M96 60v20M110 44v52M124 54v32M138 30v80M152 46v48M166 58v24M180 40v60M194 54v32M208 62v16"
        stroke="var(--accent)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </>
  ),
};

interface Job {
  id: string;
  icon: IconId;
  name: Bi;
  tool: Bi;
  why: Bi;
  know: Bi;
  url?: string;
}

/** Tool facts were checked on the makers' pages and reviews in December 2026; plans change often. */
const JOBS: Job[] = [
  {
    id: 'write',
    icon: 'pen',
    name: { en: 'Write a letter', bn: 'চিঠি লেখা' },
    tool: { en: 'Any chat assistant', bn: 'যেকোনো চ্যাট সহকারী' },
    why: { en: 'You get a draft to read and change.', bn: 'পড়ে বদলানোর মতো একটি খসড়া পাবেন।' },
    know: { en: 'Read it before you send it.', bn: 'পাঠানোর আগে পড়ে নিন।' },
  },
  {
    id: 'files',
    icon: 'report',
    name: { en: 'Ask about a long file', bn: 'লম্বা ফাইল নিয়ে প্রশ্ন' },
    tool: same('Gemini Notebook'),
    why: { en: 'It answers, and shows the place in your file.', bn: 'উত্তর দেয়, আর ফাইলের সেই জায়গা দেখায়।' },
    know: { en: 'Its old name was NotebookLM.', bn: 'এর আগের নাম ছিল NotebookLM।' },
    url: 'https://notebook.google/',
  },
  {
    id: 'excel',
    icon: 'formula',
    name: { en: 'Get help with Excel', bn: 'এক্সেলে সাহায্য' },
    tool: { en: 'Any chat assistant', bn: 'যেকোনো চ্যাট সহকারী' },
    why: { en: 'You get a formula to paste into Excel.', bn: 'এক্সেলে পেস্ট করার মতো একটি সূত্র পাবেন।' },
    know: {
      en: 'Copilot inside Excel needs a paid plan.',
      bn: 'Excel-এর ভেতরের Copilot-এর জন্য টাকা দিতে হয়।',
    },
  },
  {
    id: 'poster',
    icon: 'picture',
    name: { en: 'Make a poster', bn: 'পোস্টার বানানো' },
    tool: same('Canva'),
    why: { en: 'Pick a design and type your own words.', bn: 'একটি নকশা বেছে নিজের লেখা বসান।' },
    know: { en: 'The free plan limits AI pictures.', bn: 'ফ্রি প্ল্যানে এআই ছবির সংখ্যা সীমিত।' },
    url: 'https://www.canva.com/',
  },
  {
    id: 'voice',
    icon: 'voice',
    name: { en: 'Turn text into a voice', bn: 'লেখা থেকে কণ্ঠ' },
    tool: same('ElevenLabs'),
    why: { en: 'It reads your text aloud, also in Bangla.', bn: 'বাংলাসহ অনেক ভাষায় লেখা পড়ে শোনায়।' },
    know: {
      en: 'The free plan is not for business use.',
      bn: 'ফ্রি প্ল্যান ব্যবসার কাজে ব্যবহার করা যায় না।',
    },
    url: 'https://elevenlabs.io/',
  },
];

export function ChooseByJob() {
  const { bi, pick } = useT();
  const [job, setJob] = useState(JOBS[0]);
  return (
    <>
      <Card title={bi('What do you need?', 'আপনার কী দরকার?')} className="wt-jobs">
        <Choices look="stack" label={bi('Jobs', 'কাজ')} items={JOBS} value={job} onPick={setJob} />
      </Card>
      <Card className="wt-result">
        <svg
          key={job.id}
          viewBox="0 0 240 140"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <g className="office-pop">{RESULTS[job.id]}</g>
        </svg>
        <div role="status" className="office-answer">
          <p className="office-big">
            <b>{pick(job.tool)}</b>
            {job.url && (
              <a href={job.url} target="_blank" rel="noopener noreferrer">
                {bi('Open', 'খুলুন')} ↗
              </a>
            )}
          </p>
          <p>{pick(job.why)}</p>
          <p>
            <mark>{pick(job.know)}</mark>
          </p>
        </div>
        <p className="muted office-note">
          {bi(
            'Checked in December 2026. Free plans change often.',
            'ডিসেম্বর ২০২৬-এ যাচাই করা। ফ্রি প্ল্যান প্রায়ই বদলায়।',
          )}
        </p>
      </Card>
    </>
  );
}

/* ---------- 3. Four people need help ---------- */
const TOOL_OPTIONS: Option[] = [
  { id: 'chat', icon: 'ask', name: { en: 'Chat assistant', bn: 'চ্যাট সহকারী' } },
  { id: 'notebook', icon: 'report', name: same('Gemini Notebook') },
  { id: 'canva', icon: 'picture', name: same('Canva') },
  { id: 'voice', icon: 'voice', name: same('ElevenLabs') },
];

const PEOPLE: (Question & { look: Look; color: string; says: Bi })[] = [
  {
    id: 'report',
    look: 'glasses',
    color: 'var(--c3)',
    name: { en: 'Karim', bn: 'করিম' },
    says: {
      en: 'This report has 60 pages! What does it say about overtime?',
      bn: 'প্রতিবেদনটি ৬০ পৃষ্ঠার! ওভারটাইম নিয়ে কী বলা আছে?',
    },
    answer: 'notebook',
    why: { en: 'It finds the answer and shows the place.', bn: 'এটি উত্তর খুঁজে দেয় এবং জায়গাটি দেখায়।' },
  },
  {
    id: 'event',
    look: 'long',
    color: 'var(--c4)',
    name: { en: 'Nadia', bn: 'নাদিয়া' },
    says: {
      en: 'Blood donation day is coming. I need something for the wall.',
      bn: 'সামনে রক্তদান দিবস। দেয়ালে লাগানোর কিছু দরকার।',
    },
    answer: 'canva',
    why: { en: 'Pick a poster and type the date yourself.', bn: 'একটি পোস্টার বেছে তারিখ নিজে লিখুন।' },
  },
  {
    id: 'complaint',
    look: 'short',
    color: 'var(--c1)',
    name: { en: 'Rahim', bn: 'রহিম' },
    says: {
      en: 'A customer got a wrong bill. How do I reply politely?',
      bn: 'এক গ্রাহক ভুল বিল পেয়েছেন। ভদ্রভাবে কী উত্তর দেব?',
    },
    answer: 'chat',
    why: { en: 'Leave out the customer’s private details.', bn: 'গ্রাহকের ব্যক্তিগত তথ্য দেবেন না।' },
  },
  {
    id: 'welcome',
    look: 'long',
    color: 'var(--c5)',
    name: { en: 'Salma', bn: 'সালমা' },
    says: {
      en: 'Visitors should hear a welcome message, but I don’t like my own voice!',
      bn: 'অতিথিদের একটি স্বাগত বার্তা শোনাতে চাই, কিন্তু নিজের কণ্ঠ ভালো লাগে না!',
    },
    answer: 'voice',
    why: {
      en: 'It reads your text aloud. Tell visitors it is an AI voice.',
      bn: 'এটি লেখা পড়ে শোনায়। কণ্ঠটি এআই-এর, তা অতিথিদের জানান।',
    },
  },
];

export function PickTool() {
  const { pick } = useT();
  return (
    <Quiz
      questions={PEOPLE}
      options={TOOL_OPTIONS}
      ask={{ en: 'Which tool will help?', bn: 'কোন টুল কাজে লাগবে?' }}
      retry={{ en: 'That does not help much. Try another one.', bn: 'এতে তেমন কাজ হবে না। অন্যটি দেখুন।' }}
      scene={(person, choice) => (
        <Says
          look={person.look}
          color={person.color}
          mood={!choice ? 'flat' : choice === person.answer ? 'happy' : 'angry'}
        >
          {pick(person.says)}
        </Says>
      )}
    />
  );
}

/* ---------- 4. Score two tools ---------- */
const TESTS: { id: string; icon: IconId; name: Bi; prompt: Bi }[] = [
  {
    id: 'reply',
    icon: 'reply',
    name: { en: 'Reply', bn: 'উত্তর' },
    prompt: {
      en: 'Write a polite reply to a customer whose order is five days late. Say sorry and ask for the order number. Use under 80 words.',
      bn: 'পাঁচ দিন দেরি হওয়া অর্ডারের গ্রাহককে একটি ভদ্র উত্তর লেখো। দুঃখ প্রকাশ করো এবং অর্ডার নম্বর চাও। ৮০ শব্দের মধ্যে রাখো।',
    },
  },
  {
    id: 'translate',
    icon: 'translate',
    name: { en: 'Translation', bn: 'অনুবাদ' },
    prompt: {
      en: 'Translate into formal Bangla: “The office will open one hour later on Thursday.”',
      bn: 'আনুষ্ঠানিক ইংরেজিতে অনুবাদ করো: “বৃহস্পতিবার অফিস এক ঘণ্টা দেরিতে খুলবে।”',
    },
  },
  {
    id: 'ideas',
    icon: 'idea',
    name: { en: 'Ideas', bn: 'ধারণা' },
    prompt: {
      en: 'Suggest five low-cost ways to welcome a new colleague. Give one sentence for each.',
      bn: 'নতুন সহকর্মীকে কম খরচে স্বাগত জানানোর পাঁচটি উপায় বলো। প্রতিটির জন্য একটি বাক্য লেখো।',
    },
  },
];

const CHECKS: Bi[] = [
  { en: 'The facts are right', bn: 'তথ্যগুলো ঠিক' },
  { en: 'It sounds like us', bn: 'আমাদের মতো শোনায়' },
  { en: 'I changed very little', bn: 'সামান্যই বদলাতে হলো' },
];

export function CompareTools() {
  const { bi, pick, num } = useT();
  const [test, setTest] = useState(TESTS[0]);
  /** Stars given, as "tool-check". */
  const [stars, setStars] = useState<string[]>([]);
  const tools = [bi('First tool', 'প্রথম টুল'), bi('Second tool', 'দ্বিতীয় টুল')];
  const scores = tools.map((_, i) => stars.filter((s) => s.startsWith(String(i))).length);
  const winner = scores[0] === scores[1] ? undefined : tools[scores[0] > scores[1] ? 0 : 1];
  const [high, low] = [Math.max(...scores), Math.min(...scores)];
  return (
    <>
      <Card>
        <Choices look="tiles" label={bi('Prompts', 'প্রম্পট')} items={TESTS} value={test} onPick={setTest} />
        <div className="wt-score">
          <span />
          {tools.map((tool, i) => (
            <div key={tool} className={winner === tool ? 'wt-winner' : undefined}>
              <Robot color={i ? 'var(--c5)' : 'var(--c1)'} mood={scores[i] ? 'happy' : 'flat'} />
              <b>{tool}</b>
            </div>
          ))}
          {CHECKS.map((check, row) => [
            <span key={check.en}>{pick(check)}</span>,
            ...tools.map((tool, i) => {
              const id = `${i}-${row}`;
              const on = stars.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${tool}: ${pick(check)}`}
                  onClick={() => setStars(on ? stars.filter((s) => s !== id) : [...stars, id])}
                >
                  {on && <span className="office-pop">★</span>}
                </button>
              );
            }),
          ])}
        </div>
        <p role="status">
          <b>
            {winner
              ? bi(`${winner} wins ${high} to ${low}`, `${winner} এগিয়ে: ${num(high)}–${num(low)}`)
              : bi('Tap a box to give a star.', 'তারা দিতে ঘরে চাপ দিন।')}
          </b>
        </p>
      </Card>
      <CopyPrompt text={pick(test.prompt)} title={bi('Run this in two tools', 'দুটি টুলে এটি চালান')} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'check',
          word: { en: 'Allowed', bn: 'অনুমতি' },
          text: {
            en: 'Use a tool that your office allows.',
            bn: 'অফিস যে টুলের অনুমতি দেয়, সেটি ব্যবহার করুন।',
          },
        },
        {
          icon: 'ask',
          word: { en: 'One first', bn: 'আগে একটি' },
          text: { en: 'Learn one chat assistant well.', bn: 'একটি চ্যাট সহকারী ভালোভাবে শিখুন।' },
        },
        {
          icon: 'picture',
          word: { en: 'Special job', bn: 'বিশেষ কাজ' },
          text: {
            en: 'Posters, voices and long files have their own tools.',
            bn: 'পোস্টার, কণ্ঠ ও লম্বা ফাইলের আলাদা টুল আছে।',
          },
        },
      ]}
    />
  );
}
