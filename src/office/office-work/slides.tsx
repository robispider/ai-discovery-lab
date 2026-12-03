import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, type IconId } from '../art';
import { useDraftText, type DraftPart } from '../draft';
import { DraftFields } from '../DraftFields';
import { Choices, CopyPrompt, Quiz, Recall, type Option, type Question } from '../kit';
import { From } from '../Notice';
import { PARTS, REQUEST, type PartId } from '../sample';
import './office-work.css';

/* ---------- 1. The mistake that comes back ---------- */
const WAYS: { id: string; icon: IconId; name: Bi; next: Bi; note: Bi }[] = [
  {
    id: 'chat',
    icon: 'ask',
    name: { en: 'Correct it in the chat', bn: 'চ্যাটে ঠিক করুন' },
    next: { en: 'Dear customers, vaccines are on Sunday.', bn: 'প্রিয় গ্রাহক, রবিবার টিকা দেওয়া হবে।' },
    note: { en: 'The mistake is back.', bn: 'ভুলটি আবার এসেছে।' },
  },
  {
    id: 'rule',
    icon: 'words',
    name: { en: 'Add a rule to the project', bn: 'Project-এ নিয়ম দিন' },
    next: { en: 'Dear citizens, vaccines are on Sunday.', bn: 'প্রিয় নাগরিক, রবিবার টিকা দেওয়া হবে।' },
    note: {
      en: 'The rule “Say citizens” works for every notice.',
      bn: '“নাগরিক লেখো” নিয়মটি সব নোটিশে কাজ করবে।',
    },
  },
];

export function MistakeReturns() {
  const { bi, pick } = useT();
  const [way, setWay] = useState<(typeof WAYS)[number]>();
  return (
    <>
      <Card title={bi('This week', 'এ সপ্তাহে')}>
        <p className="office-paper office-big">
          <span>
            {bi('Dear', 'প্রিয়')} <mark>{bi('customers', 'গ্রাহক')}</mark>
            {bi(', the office is closed today.', ', আজ অফিস বন্ধ।')}
          </span>
        </p>
        <p>{bi('You want it to say “citizens”.', 'আপনি চান “নাগরিক” লেখা হোক।')}</p>
        <Choices
          label={bi('Ways to fix it', 'ঠিক করার উপায়')}
          items={WAYS}
          value={way}
          onPick={setWay}
          look="stack"
        />
      </Card>
      <Card title={bi('Next week, in a new chat', 'পরের সপ্তাহে, নতুন চ্যাটে')}>
        {way && (
          <p className="office-paper office-big office-pop" key={way.id}>
            {pick(way.next)}
          </p>
        )}
        <p role="status" className="office-big">
          {way ? pick(way.note) : bi('First, choose how to fix it.', 'আগে ঠিক করার উপায় বাছুন।')}
        </p>
      </Card>
    </>
  );
}

/* ---------- 2. One line for each job ---------- */
type Line = [PartId | null, Bi];

const DATE: Line = ['format', { en: 'Date: 3 December 2026', bn: 'তারিখ: ৩ ডিসেম্বর ২০২৬' }];
const MEMO: Line = ['format', { en: 'Memo no: [blank]', bn: 'স্মারক নম্বর: [ফাঁকা]' }];
const SIGNER: Line = [
  'info',
  { en: 'Administrative Officer, Shapla Union Parishad', bn: 'প্রশাসনিক কর্মকর্তা, শাপলা ইউনিয়ন পরিষদ' },
];

const JOBS: { id: string; icon: IconId; name: Bi; ask: Bi; lines: Line[] }[] = [
  {
    id: 'notice',
    icon: 'notice',
    name: { en: 'Notice', bn: 'নোটিশ' },
    ask: REQUEST,
    lines: [
      MEMO,
      DATE,
      ['format', { en: 'Subject: Office closed on 16 December', bn: 'বিষয়: ১৬ ডিসেম্বর অফিস বন্ধ' }],
      ['rules', { en: 'The office is closed on 16 December.', bn: '১৬ ডিসেম্বর অফিস বন্ধ থাকবে।' }],
      ['info', { en: 'It opens again on 17 December at 9 am.', bn: '১৭ ডিসেম্বর সকাল ৯টা থেকে আবার খোলা।' }],
      SIGNER,
    ],
  },
  {
    id: 'reply',
    icon: 'reply',
    name: { en: 'Reply', bn: 'জবাব' },
    ask: {
      en: 'Reply to a citizen: what is the birth registration fee at age 2?',
      bn: 'একজন নাগরিককে জবাব লেখো: ২ বছর বয়সে জন্ম নিবন্ধনের ফি কত?',
    },
    lines: [
      MEMO,
      DATE,
      ['format', { en: 'Subject: Birth registration fee', bn: 'বিষয়: জন্ম নিবন্ধনের ফি' }],
      ['info', { en: 'The fee is 25 taka.', bn: 'ফি ২৫ টাকা।' }],
      ['rules', { en: 'Thank you for asking.', bn: 'জানতে চাওয়ার জন্য ধন্যবাদ।' }],
      SIGNER,
    ],
  },
  {
    id: 'minutes',
    icon: 'list',
    name: { en: 'Minutes', bn: 'কার্যবিবরণী' },
    ask: {
      en: 'Write minutes: the Ward 3 member will clean the canal by 15 January.',
      bn: 'কার্যবিবরণী লেখো: ৩ নম্বর ওয়ার্ডের সদস্য ১৫ জানুয়ারির মধ্যে খাল পরিষ্কার করাবেন।',
    },
    lines: [
      ['info', { en: 'Shapla Union Parishad', bn: 'শাপলা ইউনিয়ন পরিষদ' }],
      DATE,
      ['rules', { en: 'Present: [blank]', bn: 'উপস্থিত: [ফাঁকা]' }],
      ['format', { en: 'Decision 1: Clean the canal.', bn: 'সিদ্ধান্ত ১: খাল পরিষ্কার করা হবে।' }],
      ['format', { en: 'Who: Ward 3 member', bn: 'কে করবেন: ৩ নম্বর ওয়ার্ডের সদস্য' }],
      ['format', { en: 'By: 15 January', bn: 'কবের মধ্যে: ১৫ জানুয়ারি' }],
    ],
  },
];

export function OneLine() {
  const { bi, pick } = useT();
  const [job, setJob] = useState(JOBS[0]);
  return (
    <>
      <Card title={bi('You type one line', 'আপনি লেখেন এক লাইন')}>
        <Choices label={bi('Jobs', 'কাজ')} items={JOBS} value={job} onPick={setJob} />
        <p className="office-prompt office-big">{pick(job.ask)}</p>
        <ul className="ow-key">
          {PARTS.map((p) => (
            <li key={p.id} className={`part-${p.id}`}>
              <Icon id={p.icon} /> <From part={p.id}>{pick(p.name)}</From>
            </li>
          ))}
        </ul>
      </Card>
      <Card title={bi('The project does the rest', 'বাকিটা Project করে')}>
        <div className="office-paper office-pop ow-result" key={job.id}>
          {job.lines.map(([part, text]) => (
            <p key={text.en}>{part ? <From part={part}>{pick(text)}</From> : pick(text)}</p>
          ))}
        </div>
        <p>
          {bi(
            'Check the names, dates and numbers before you sign.',
            'স্বাক্ষরের আগে নাম, তারিখ ও সংখ্যা মিলিয়ে নিন।',
          )}
        </p>
      </Card>
    </>
  );
}

/* ---------- 3. The same project or a new one? ---------- */
const HOMES: Option[] = [
  { id: 'same', icon: 'ask', name: { en: 'New chat in Office Helper', bn: 'অফিস সহকারীতে নতুন চ্যাট' } },
  { id: 'new', icon: 'save', name: { en: 'A new project', bn: 'নতুন Project' } },
  { id: 'out', icon: 'lock', name: { en: 'Keep it out of AI', bn: 'এআই-কে দেব না' } },
];

const WORK: (Question & { text: Bi })[] = [
  {
    id: 'holiday',
    name: { en: 'Eid holiday', bn: 'ঈদের ছুটি' },
    text: { en: 'Tell citizens about the Eid holiday.', bn: 'নাগরিকদের ঈদের ছুটির কথা জানাতে হবে।' },
    answer: 'same',
    why: { en: 'It is one more notice.', bn: 'এটি আরেকটি নোটিশ মাত্র।' },
  },
  {
    id: 'shelter',
    name: { en: 'Flood shelter', bn: 'আশ্রয়কেন্দ্র' },
    text: {
      en: 'Repair the flood shelter: six months, its own budget and letters.',
      bn: 'বন্যা আশ্রয়কেন্দ্র মেরামত: ছয় মাস, আলাদা বাজেট ও চিঠিপত্র।',
    },
    answer: 'new',
    why: { en: 'It is long work with its own files.', bn: 'এটি লম্বা কাজ, এর ফাইলও আলাদা।' },
  },
  {
    id: 'allowance',
    name: { en: 'Allowance list', bn: 'ভাতার তালিকা' },
    text: {
      en: 'Check 300 NID and bKash numbers for the old-age allowance.',
      bn: 'বয়স্ক ভাতার ৩০০ জনের এনআইডি ও বিকাশ নম্বর মেলাতে হবে।',
    },
    answer: 'out',
    why: { en: 'These are citizens’ private details.', bn: 'এগুলো নাগরিকদের ব্যক্তিগত তথ্য।' },
  },
];

export function SameOrNew() {
  const { pick } = useT();
  return (
    <Quiz
      questions={WORK}
      options={HOMES}
      ask={{ en: 'Where do you do it?', bn: 'এটি কোথায় করবেন?' }}
      retry={{
        en: 'Try again. Does it need its own files? Is it private?',
        bn: 'আবার চেষ্টা করুন। এর কি আলাদা ফাইল লাগবে? এটি কি ব্যক্তিগত?',
      }}
      scene={({ text }) => <p className="office-paper office-big ow-job">{pick(text)}</p>}
    />
  );
}

/* ---------- 4. Your next project ---------- */
const plan = (id: string, icon: IconId, name: Bi, rules: Bi, format: Bi, files: Bi) => ({
  id,
  icon,
  name,
  labelled: true,
  fields: [
    { id: `${id}-rules`, icon: 'words', name: PARTS[0].name, start: rules },
    { id: `${id}-format`, icon: 'report', name: PARTS[1].name, start: format },
    { id: `${id}-files`, icon: 'home', name: { en: 'Files to add', bn: 'যে ফাইল দেবেন' }, start: files },
  ] satisfies DraftPart['fields'],
});

const PLANS = [
  plan(
    'road',
    'table',
    { en: 'Road repair', bn: 'রাস্তা মেরামত' },
    {
      en: 'Use only the dates and costs in the files.',
      bn: 'শুধু ফাইলের তারিখ ও খরচ ব্যবহার করো।',
    },
    {
      en: 'Progress report: work done, money spent, next step',
      bn: 'অগ্রগতি প্রতিবেদন: কাজ হয়েছে, খরচ হয়েছে, পরের ধাপ',
    },
    { en: 'Work plan, approved budget', bn: 'কাজের পরিকল্পনা, অনুমোদিত বাজেট' },
  ),
  plan(
    'vaccine',
    'person',
    { en: 'Vaccine campaign', bn: 'টিকা কর্মসূচি' },
    { en: 'Write for parents, in simple words.', bn: 'মা-বাবার জন্য সহজ ভাষায় লেখো।' },
    { en: 'Notice: place, date, time, who should come', bn: 'নোটিশ: স্থান, তারিখ, সময়, কারা আসবে' },
    { en: 'List of centres and dates', bn: 'কেন্দ্র ও তারিখের তালিকা' },
  ),
  plan(
    'budget',
    'money',
    { en: 'Yearly budget', bn: 'বার্ষিক বাজেট' },
    { en: 'Show how you got each total.', bn: 'প্রতিটি যোগফল কীভাবে পেলে, দেখাও।' },
    { en: 'Table: item, last year, this year, change', bn: 'ছক: খাত, গত বছর, এ বছর, পার্থক্য' },
    { en: 'Last year’s budget, this year’s proposals', bn: 'গত বছরের বাজেট, এ বছরের প্রস্তাব' },
  ),
];

export function NextProject() {
  const { bi, pick } = useT();
  const { part } = useDraftText();
  const [current, setCurrent] = useState(PLANS[0]);
  return (
    <>
      <Card className="ow-plan">
        <Choices label={bi('Projects', 'Project')} items={PLANS} value={current} onPick={setCurrent} />
        <DraftFields part={current} />
      </Card>
      <CopyPrompt title={pick(current.name)} text={part(current)} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'ask',
          word: { en: 'Ask', bn: 'বলুন' },
          text: { en: 'One line, in a new chat in the project.', bn: 'Project-এর নতুন চ্যাটে, এক লাইনে।' },
        },
        {
          icon: 'check',
          word: { en: 'Check', bn: 'মিলিয়ে নিন' },
          text: { en: 'Names, dates and numbers, before you sign.', bn: 'স্বাক্ষরের আগে নাম, তারিখ ও সংখ্যা।' },
        },
        {
          icon: 'pen',
          word: { en: 'Fix', bn: 'ঠিক করুন' },
          text: {
            en: 'Change the project, so the mistake stays away.',
            bn: 'Project বদলান, যাতে ভুল আর না আসে।',
          },
        },
      ]}
    />
  );
}
