import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot, type IconId } from '../art';
import { FACTS, useDraftText } from '../draft';
import { DraftFields } from '../DraftFields';
import { CopyPrompt, Quiz, Recall, Says, type Option, type Question } from '../kit';
import '../assistant/assistant.css';
import './files.css';

/* ---------- 1. Guessing ---------- */
const GUESSES: Bi[] = [
  { en: '20 taka a day.', bn: 'দিনে ২০ টাকা।' },
  { en: '50 taka a week.', bn: 'সপ্তাহে ৫০ টাকা।' },
  { en: 'There is no fee!', bn: 'কোনো ফি নেই!' },
];

export function Guessing() {
  const { bi, pick } = useT();
  const [asked, setAsked] = useState(0);
  const all = asked === GUESSES.length;
  return (
    <>
      <Card>
        <Says look="glasses" mood={asked > 1 ? 'angry' : asked ? 'flat' : 'happy'} color="var(--c3)">
          {bi('How much is the late fee?', 'দেরির ফি কত?')}
        </Says>
      </Card>
      <Card title={bi('Your assistant answers', 'সহকারীর উত্তর')} className="fi-guesses">
        <ol>
          {GUESSES.slice(0, asked).map((g) => (
            <li key={g.en} className="office-say office-big office-pop">
              {pick(g)}
            </li>
          ))}
        </ol>
        <p role="status" className="office-big">
          {all &&
            bi(
              'It is guessing. It has never seen your price list.',
              'এটি অনুমান করছে। আপনার ফি-এর তালিকা কখনো দেখেনি।',
            )}
        </p>
        <button type="button" className="btn" onClick={() => setAsked(all ? 0 : asked + 1)}>
          {all
            ? bi('Start again', 'আবার শুরু')
            : asked
              ? bi('Ask again', 'আবার জিজ্ঞেস করুন')
              : bi('Ask the assistant', 'সহকারীকে জিজ্ঞেস করুন')}
        </button>
      </Card>
    </>
  );
}

/* ---------- 2. Add the files ---------- */
const FILES: { id: string; icon: IconId; name: Bi; inside: Bi; ask: Bi; guess: Bi; fact: Bi }[] = [
  {
    id: 'prices',
    icon: 'money',
    name: { en: 'Price list', bn: 'ফি-এর তালিকা' },
    inside: { en: 'Late books: 5 taka a day', bn: 'দেরিতে ফেরত: দিনে ৫ টাকা' },
    ask: { en: 'How much is the late fee?', bn: 'দেরির ফি কত?' },
    guess: { en: 'Maybe 20 taka?', bn: 'হয়তো ২০ টাকা?' },
    fact: { en: '5 taka a day.', bn: 'দিনে ৫ টাকা।' },
  },
  {
    id: 'hours',
    icon: 'invite',
    name: { en: 'Opening hours', bn: 'খোলার সময়' },
    inside: { en: 'Sunday to Thursday, 9 am', bn: 'রবি থেকে বৃহস্পতি, সকাল ৯টা' },
    ask: { en: 'Are you open on Friday?', bn: 'শুক্রবার খোলা?' },
    guess: { en: 'Yes, I think so.', bn: 'হ্যাঁ, মনে হয়।' },
    fact: { en: 'No. We open on Sunday at 9 am.', bn: 'না। রবিবার সকাল ৯টায় খুলি।' },
  },
  {
    id: 'rules',
    icon: 'report',
    name: { en: 'Member rules', bn: 'সদস্যদের নিয়ম' },
    inside: { en: 'Take up to 4 books', bn: 'সর্বোচ্চ ৪টি বই' },
    ask: { en: 'How many books can I take?', bn: 'কয়টি বই নিতে পারি?' },
    guess: { en: 'Ten, probably.', bn: 'সম্ভবত দশটি।' },
    fact: { en: 'Up to 4 books.', bn: 'সর্বোচ্চ ৪টি বই।' },
  },
];

export function AddFiles() {
  const { bi, pick, num } = useT();
  const [given, setGiven] = useState<string[]>([]);
  const toggle = (id: string) =>
    setGiven(given.includes(id) ? given.filter((x) => x !== id) : [...given, id]);
  return (
    <>
      <Card title={bi('Give it a file', 'একটি ফাইল দিন')} className="as-teach">
        <div className="as-lessons fi-files" role="group" aria-label={bi('Files', 'ফাইল')}>
          {FILES.map((f) => (
            <button key={f.id} type="button" aria-pressed={given.includes(f.id)} onClick={() => toggle(f.id)}>
              <Icon id={f.icon} />
              <b>{pick(f.name)}</b>
              <small>{pick(f.inside)}</small>
            </button>
          ))}
        </div>
        <div className="as-robot">
          <Robot mood={given.length === FILES.length ? 'happy' : 'flat'} />
        </div>
      </Card>
      <Card title={bi('Readers ask', 'পাঠকেরা জানতে চান')}>
        <dl className="fi-answers">
          {FILES.map((f) => {
            const known = given.includes(f.id);
            return (
              <div key={f.id}>
                <dt className="office-prompt">{pick(f.ask)}</dt>
                <dd key={String(known)} className={known ? 'office-say office-pop known' : 'office-say'}>
                  {pick(known ? f.fact : f.guess)}
                  <small>
                    {known ? bi(`From: ${f.name.en}`, `উৎস: ${f.name.bn}`) : bi('A guess', 'অনুমান')}
                  </small>
                </dd>
              </div>
            );
          })}
        </dl>
        <p role="status">
          <b>
            {bi(
              `${given.length} of ${FILES.length} answers come from a file.`,
              `${num(FILES.length)}টির মধ্যে ${num(given.length)}টি উত্তর ফাইল থেকে।`,
            )}
          </b>
        </p>
      </Card>
    </>
  );
}

/* ---------- 3. Which files? ---------- */
const CHOICES: Option[] = [
  { id: 'add', icon: 'save', name: { en: 'Add it', bn: 'দেব' } },
  {
    id: 'clean',
    icon: 'pen',
    name: { en: 'Remove the private parts, then add it', bn: 'ব্যক্তিগত অংশ সরিয়ে দেব' },
  },
  { id: 'leave', icon: 'lock', name: { en: 'Leave it out', bn: 'দেব না' } },
];

/** A line in [brackets] is the one that decides the answer. */
const DESK: (Question & { title: Bi; lines: Bi[] })[] = [
  {
    id: 'hours',
    name: { en: 'Holidays', bn: 'ছুটি' },
    title: { en: 'Holidays this year', bn: 'এ বছরের ছুটি' },
    lines: [
      { en: '[Checked this month]', bn: '[এ মাসে যাচাই করা]' },
      { en: '16 December: closed', bn: '১৬ ডিসেম্বর: বন্ধ' },
      { en: '25 December: closed', bn: '২৫ ডিসেম্বর: বন্ধ' },
    ],
    answer: 'add',
    why: { en: 'It is correct, and anyone may read it.', bn: 'তথ্য সঠিক, আর সবাই পড়তে পারেন।' },
  },
  {
    id: 'questions',
    name: { en: 'Questions', bn: 'প্রশ্ন' },
    title: { en: 'Questions readers ask', bn: 'পাঠকদের প্রশ্ন' },
    lines: [
      { en: 'Can I renew by phone? Yes.', bn: 'ফোনে নবায়ন করা যায়? হ্যাঁ।' },
      { en: '[Asked by Rahim Uddin, 555 0142]', bn: '[জানতে চেয়েছেন রহিম উদ্দিন, ৫৫৫ ০১৪২]' },
    ],
    answer: 'clean',
    why: { en: 'The answers help. The name and number do not.', bn: 'উত্তরগুলো কাজের। নাম ও নম্বর নয়।' },
  },
  {
    id: 'old',
    name: { en: 'Old prices', bn: 'পুরোনো ফি' },
    title: { en: 'Price list', bn: 'ফি-এর তালিকা' },
    lines: [
      { en: '[Year: 2019]', bn: '[সাল: ২০১৯]' },
      { en: 'Late books: 2 taka a day', bn: 'দেরিতে ফেরত: দিনে ২ টাকা' },
    ],
    answer: 'leave',
    why: { en: 'It would tell readers the old price.', bn: 'পাঠকেরা পুরোনো ফি জানবেন।' },
  },
  {
    id: 'staff',
    name: { en: 'Sick leave', bn: 'অসুস্থতার ছুটি' },
    title: { en: 'Sick leave', bn: 'অসুস্থতার ছুটি' },
    lines: [
      { en: '[Nadia: back pain, 3 days]', bn: '[নাদিয়া: কোমরব্যথা, ৩ দিন]' },
      { en: '[Karim: surgery, 10 days]', bn: '[করিম: অস্ত্রোপচার, ১০ দিন]' },
    ],
    answer: 'leave',
    why: { en: 'All of it is private.', bn: 'এর সবটাই ব্যক্তিগত।' },
  },
];

export function SortFiles() {
  const { pick } = useT();
  return (
    <Quiz
      questions={DESK}
      options={CHOICES}
      ask={{ en: 'What do you do with this file?', bn: 'এই ফাইলটি কী করবেন?' }}
      retry={{ en: 'Look at the marked line and try again.', bn: 'চিহ্নিত লাইনটি দেখে আবার চেষ্টা করুন।' }}
      scene={({ title, lines }, choice) => (
        <div className="office-paper fi-file">
          <b>{pick(title)}</b>
          {lines.map((line) => {
            const text = pick(line);
            const plain = text.replace(/[[\]]/g, '');
            return <p key={line.en}>{choice && plain !== text ? <mark>{plain}</mark> : plain}</p>;
          })}
        </div>
      )}
    />
  );
}

/* ---------- 4. Your fact sheet ---------- */
export function FactSheet() {
  const { bi } = useT();
  const { part } = useDraftText();
  return (
    <>
      <Card title={bi('Facts anyone may know', 'যা সবাই জানতে পারেন')}>
        <DraftFields part={FACTS} />
      </Card>
      <CopyPrompt title={bi('Your fact sheet', 'আপনার তথ্যপত্র')} text={part(FACTS)} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'invite',
          word: { en: 'Current', bn: 'হালনাগাদ' },
          text: { en: 'An old file gives old answers.', bn: 'পুরোনো ফাইল পুরোনো উত্তর দেয়।' },
        },
        {
          icon: 'lock',
          word: { en: 'Safe', bn: 'নিরাপদ' },
          text: { en: 'Add only what every user may read.', bn: 'শুধু তা-ই দিন, যা সব ব্যবহারকারী পড়তে পারেন।' },
        },
        {
          icon: 'report',
          word: { en: 'Source', bn: 'উৎস' },
          text: { en: 'Ask which file the answer came from.', bn: 'জিজ্ঞেস করুন, উত্তরটি কোন ফাইল থেকে এসেছে।' },
        },
      ]}
    />
  );
}
