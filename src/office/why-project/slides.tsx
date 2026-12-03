import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot, type IconId } from '../art';
import { Choices, CopyPrompt, Quiz, Recall, type Option, type Question } from '../kit';
import { Notice } from '../Notice';
import { ALL, PARTS, REQUEST, type PartId } from '../sample';
import './why-project.css';

/* ---------- 1. An ordinary chat ---------- */
const EXPLAIN: Bi[] = [
  REQUEST,
  { en: 'We are Shapla Union Parishad.', bn: 'আমরা শাপলা ইউনিয়ন পরিষদ।' },
  { en: 'Use simple words, please.', bn: 'সহজ ভাষায় লেখো।' },
  { en: 'Add the memo number, date and subject.', bn: 'স্মারক নম্বর, তারিখ ও বিষয় দাও।' },
  { en: 'We open at 9 am.', bn: 'আমরা সকাল ৯টায় খুলি।' },
];

export function OrdinaryChat() {
  const { bi, pick, num } = useT();
  const [sent, setSent] = useState(0);
  const all = sent === EXPLAIN.length;
  return (
    <>
      <Card title={bi('Ordinary chat', 'সাধারণ চ্যাট')}>
        <ol className="wp-chat">
          {EXPLAIN.slice(0, sent).map((m) => (
            <li key={m.en} className="office-prompt office-pop">
              {pick(m)}
            </li>
          ))}
        </ol>
      </Card>
      <Card className="wp-count">
        <Robot mood={all ? 'flat' : 'happy'} />
        <p role="status" className="office-big">
          {all
            ? bi(
                'Five messages for one notice. A new chat forgets them all.',
                'একটি নোটিশের জন্য পাঁচটি বার্তা। নতুন চ্যাটে সব ভুলে যাবে।',
              )
            : sent
              ? bi(`Messages so far: ${sent}`, `এ পর্যন্ত বার্তা: ${num(sent)}টি`)
              : bi('It knows nothing about your office.', 'এটি আপনার অফিস সম্পর্কে কিছু জানে না।')}
        </p>
        <button type="button" className="btn" onClick={() => setSent(all ? 0 : sent + 1)}>
          {all
            ? bi('Start again', 'আবার শুরু')
            : sent
              ? bi('Explain more', 'আরও বুঝিয়ে বলুন')
              : bi('Ask for a notice', 'নোটিশ লিখতে বলুন')}
        </button>
      </Card>
    </>
  );
}

/* ---------- 2. One request, three parts ---------- */
export function AddParts() {
  const { bi, pick } = useT();
  const [has, setHas] = useState<PartId[]>([]);
  return (
    <>
      <Card title={bi('Your project', 'আপনার Project')}>
        <div className="sample-parts" role="group" aria-label={bi('Parts of the project', 'Project-এর অংশ')}>
          {PARTS.map((p) => {
            const on = has.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`part-${p.id}`}
                aria-pressed={on}
                onClick={() => setHas(on ? has.filter((id) => id !== p.id) : [...has, p.id])}
              >
                <Icon id={p.icon} />
                <b>{pick(p.name)}</b>
                <span aria-hidden="true">{on ? '✓' : '+'}</span>
                <small>{p.lines.map(pick).join(' · ')}</small>
              </button>
            );
          })}
        </div>
        <p role="status" className="office-big">
          {has.length === ALL.length
            ? bi(
                'You typed one line. The project did the rest.',
                'আপনি লিখেছেন এক লাইন। বাকিটা Project করেছে।',
              )
            : has.length
              ? bi('Better. Add the other parts.', 'আগের চেয়ে ভালো। বাকি অংশও দিন।')
              : bi('The project is empty.', 'Project-এ এখনো কিছু নেই।')}
        </p>
      </Card>
      <Card title={bi('You type one line', 'আপনি লেখেন এক লাইন')}>
        <p className="office-prompt">{pick(REQUEST)}</p>
        <Notice has={has} />
      </Card>
    </>
  );
}

/* ---------- 3. Which part fixes it? ---------- */
const FIXES: Option[] = PARTS.map(({ id, icon, name }) => ({ id, icon, name }));

const WRONG: (Question & { text: Bi })[] = [
  {
    id: 'time',
    name: { en: 'Wrong time', bn: 'ভুল সময়' },
    text: { en: 'The office opens at 10 am.', bn: 'অফিস সকাল ১০টায় খোলে।' },
    answer: 'info',
    why: { en: 'Opening hours are a fact about your office.', bn: 'খোলার সময় আপনার অফিসের একটি তথ্য।' },
  },
  {
    id: 'memo',
    name: { en: 'No memo number', bn: 'স্মারক নম্বর নেই' },
    text: {
      en: 'Subject: Vaccine day\nChildren get vaccines on Sunday.',
      bn: 'বিষয়: টিকা দিবস\nরবিবার শিশুদের টিকা দেওয়া হবে।',
    },
    answer: 'format',
    why: { en: 'The format says what every notice must have.', bn: 'নোটিশে কী কী থাকবে, তা ছকে লেখা থাকে।' },
  },
  {
    id: 'long',
    name: { en: 'Hard words', bn: 'কঠিন ভাষা' },
    text: {
      en: 'Citizens are hereby requested to furnish the requisite documentation.',
      bn: 'নাগরিকগণকে প্রয়োজনীয় দলিলাদি দাখিলকরণের নিমিত্ত অনুরোধ জ্ঞাপন করা হলো।',
    },
    answer: 'rules',
    why: { en: 'The rule “Use simple words” fixes it.', bn: '“সহজ ভাষায় লেখো” নিয়মটি দিলেই ঠিক হবে।' },
  },
];

export function WhichPart() {
  const { pick } = useT();
  return (
    <Quiz
      questions={WRONG}
      options={FIXES}
      ask={{ en: 'Which part do you fix?', bn: 'কোন অংশ ঠিক করবেন?' }}
      retry={{
        en: 'Try again. Is it about the words, the layout or a fact?',
        bn: 'আবার চেষ্টা করুন। সমস্যা ভাষায়, সাজানোয়, নাকি তথ্যে?',
      }}
      scene={({ text }) => <p className="office-paper office-big wp-wrong">{pick(text)}</p>}
    />
  );
}

/* ---------- 4. Try it without a project ---------- */
const JOBS: { id: string; icon: IconId; name: Bi; ask: Bi }[] = [
  { id: 'notice', icon: 'notice', name: { en: 'Notice', bn: 'নোটিশ' }, ask: REQUEST },
  {
    id: 'reply',
    icon: 'reply',
    name: { en: 'Reply', bn: 'জবাব' },
    ask: {
      en: 'Reply to a citizen: when is our office open?',
      bn: 'একজন নাগরিককে জবাব লেখো: আমাদের অফিস কখন খোলা?',
    },
  },
  {
    id: 'minutes',
    icon: 'list',
    name: { en: 'Minutes', bn: 'কার্যবিবরণী' },
    ask: {
      en: 'Write minutes: we decided to clean the canal by 15 January.',
      bn: 'কার্যবিবরণী লেখো: ১৫ জানুয়ারির মধ্যে খাল পরিষ্কারের সিদ্ধান্ত হয়েছে।',
    },
  },
];

const CHECKS: { id: PartId; text: Bi }[] = [
  { id: 'rules', text: { en: 'Words your citizens understand', bn: 'নাগরিকের বোঝার মতো ভাষা' } },
  { id: 'format', text: { en: 'Your office’s format', bn: 'আপনার অফিসের ছক' } },
  { id: 'info', text: { en: 'Your office’s name and facts', bn: 'আপনার অফিসের নাম ও তথ্য' } },
];

export function TryWithout() {
  const { bi, pick, num } = useT();
  const [job, setJob] = useState(JOBS[0]);
  const [got, setGot] = useState<PartId[]>([]);
  const missing = CHECKS.length - got.length;
  return (
    <>
      <Card title={bi('What did the answer get right?', 'উত্তরে কী কী ঠিক আছে?')}>
        <Choices label={bi('Jobs', 'কাজ')} items={JOBS} value={job} onPick={setJob} look="tiles" />
        <div className="wp-checks">
          {CHECKS.map(({ id, text }) => (
            <label key={id} className="office-confirm">
              <input
                type="checkbox"
                checked={got.includes(id)}
                onChange={() => setGot(got.includes(id) ? got.filter((g) => g !== id) : [...got, id])}
              />
              {pick(text)}
            </label>
          ))}
        </div>
        <p role="status" className="office-big">
          {missing
            ? bi(
                `Not right yet: ${missing}. Your project will fix that.`,
                `এখনো ঠিক নেই: ${num(missing)}টি। Project এগুলো ঠিক করবে।`,
              )
            : bi('A project gives you this every time.', 'Project থাকলে প্রতিবার এমনই পাবেন।')}
        </p>
      </Card>
      <CopyPrompt
        title={bi('Paste it into an ordinary chat', 'সাধারণ চ্যাটে পেস্ট করুন')}
        text={pick(job.ask)}
      />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'words',
          className: 'part-rules',
          word: { en: 'Rules', bn: 'নিয়ম' },
          text: { en: 'How the assistant writes.', bn: 'সহকারী কীভাবে লিখবে।' },
        },
        {
          icon: 'report',
          className: 'part-format',
          word: { en: 'Format', bn: 'ছক' },
          text: { en: 'What each paper looks like.', bn: 'কোন কাগজ দেখতে কেমন হবে।' },
        },
        {
          icon: 'home',
          className: 'part-info',
          word: { en: 'Information', bn: 'তথ্য' },
          text: { en: 'Facts about your office.', bn: 'আপনার অফিসের নাম, সময় ও সেবা।' },
        },
      ]}
    />
  );
}
