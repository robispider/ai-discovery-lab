import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import type { Lang } from '../../store/useLab';
import { Face, Icon, Robot, type IconId } from '../art';
import { CopyOfficeText, Quiz, Recall, type Question } from '../kit';
import { cleanText } from './clean';
import './stay-safe.css';

/* ---------- 1. Where does it go? ---------- */
const DETAILS: { icon: IconId; name: Bi }[] = [
  { icon: 'person', name: { en: 'Name', bn: 'নাম' } },
  { icon: 'label', name: { en: 'ID number', bn: 'আইডি নম্বর' } },
  { icon: 'phone', name: { en: 'Phone', bn: 'ফোন' } },
  { icon: 'money', name: { en: 'Bank account', bn: 'ব্যাংক হিসাব' } },
];

const TRIP: { action: Bi; after: Bi }[] = [
  { action: { en: 'Paste and send', bn: 'পেস্ট করে পাঠান' }, after: { en: '', bn: '' } },
  {
    action: { en: 'Take it back', bn: 'ফিরিয়ে আনুন' },
    after: { en: 'It left your office.', bn: 'তথ্য অফিসের বাইরে চলে গেছে।' },
  },
  {
    action: { en: 'Start again', bn: 'আবার শুরু' },
    after: { en: 'Too late. Copies can stay there.', bn: 'দেরি হয়ে গেছে। কপি থেকে যেতে পারে।' },
  },
];

export function WholeMessage() {
  const { bi, pick } = useT();
  const [step, setStep] = useState(0);
  const sent = step > 0;
  const details = (
    <ul className="ss-details">
      {DETAILS.map(({ icon, name }, i) => (
        <li key={name.en} className="office-pop" style={{ animationDelay: `${i * 0.15}s` }}>
          <Icon id={icon} />
          {pick(name)}
        </li>
      ))}
    </ul>
  );
  return (
    <Card className="ss-trip">
      <div className="ss-place">
        <h3>{bi('Your office', 'আপনার অফিস')}</h3>
        {!sent && details}
        <Face look="long" color="var(--c4)" mood={(['happy', 'flat', 'angry'] as const)[step]} />
      </div>
      <div className="ss-wire">
        <svg viewBox="0 0 120 40" aria-hidden="true">
          <path
            d="M4 20h110M98 6l16 14-16 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        <button
          type="button"
          className={sent ? 'btn ghost' : 'btn'}
          onClick={() => setStep((step + 1) % TRIP.length)}
        >
          {pick(TRIP[step].action)}
        </button>
        <p role="status" className="office-big">
          <b>{pick(TRIP[step].after)}</b>
        </p>
      </div>
      <div className="ss-place ss-away">
        <h3>{bi('The AI company', 'এআই কোম্পানি')}</h3>
        {sent && details}
        <Robot mood={sent ? 'happy' : 'flat'} />
      </div>
    </Card>
  );
}

/* ---------- 2. Black out the private details ---------- */

/** A message in pieces. A piece with `safe` is private; `safe` is what can stand in its place. */
const MESSAGE: Record<Lang, { text: string; safe?: string }[]> = {
  en: [
    { text: 'Write a polite reply to ' },
    { text: 'Rahim Uddin', safe: 'a customer' },
    { text: ' (ID 1234 5678)', safe: '' },
    { text: ' (phone 555 0142)', safe: '' },
    { text: '. The refund has not reached the bank account' },
    { text: ' (0012 3456 789)', safe: '' },
    { text: '.' },
  ],
  bn: [
    { text: 'ভদ্র ভাষায় উত্তর লেখো ' },
    { text: 'রহিম উদ্দিনকে', safe: 'একজন গ্রাহককে' },
    { text: ' (আইডি ১২৩৪ ৫৬৭৮)', safe: '' },
    { text: ' (ফোন ৫৫৫ ০১৪২)', safe: '' },
    { text: '। ফেরতের টাকা এখনো ব্যাংক অ্যাকাউন্টে' },
    { text: ' (০০১২ ৩৪৫৬ ৭৮৯)', safe: '' },
    { text: ' পৌঁছায়নি।' },
  ],
};
const PRIVATE_COUNT = MESSAGE.en.filter((p) => p.safe !== undefined).length;

export function RemoveDetails() {
  const { bi, lang, num } = useT();
  const [removed, setRemoved] = useState<number[]>([]);
  const left = PRIVATE_COUNT - removed.length;
  const toggle = (i: number) =>
    setRemoved((now) => (now.includes(i) ? now.filter((x) => x !== i) : [...now, i]));
  return (
    <>
      <Card title={bi('Your message', 'আপনার বার্তা')}>
        <p className="office-big ss-message">
          {MESSAGE[lang].map((piece, i) =>
            piece.safe === undefined ? (
              <span key={i}>{piece.text}</span>
            ) : (
              <span key={i}>
                {piece.text.startsWith(' ') && ' '}
                <button type="button" aria-pressed={removed.includes(i)} onClick={() => toggle(i)}>
                  {piece.text.trim()}
                </button>
              </span>
            ),
          )}
        </p>
      </Card>
      <Card title={bi('What the AI sees', 'এআই যা দেখে')} className="ss-sees">
        <p className="office-prompt office-big">
          {MESSAGE[lang].map((p, i) => (removed.includes(i) ? p.safe : p.text)).join('')}
        </p>
        <Robot mood={left === 0 ? 'happy' : 'flat'} />
        <div>
          <div className="ss-locks" aria-hidden="true">
            {Array.from({ length: PRIVATE_COUNT }, (_, i) => (
              <span key={i} className={i < removed.length ? 'on' : undefined}>
                <Icon id="lock" />
              </span>
            ))}
          </div>
          <p role="status">
            <b>
              {left === 0
                ? bi('Safe to paste. ', 'এখন পেস্ট করা নিরাপদ। ')
                : bi(
                    `${left} private ${left === 1 ? 'detail' : 'details'} left.`,
                    `আরও ${num(left)}টি ব্যক্তিগত তথ্য আছে।`,
                  )}
            </b>
            {left === 0 && bi('The AI can still write the reply.', 'এআই এখনো উত্তরটি লিখতে পারবে।')}
          </p>
        </div>
      </Card>
    </>
  );
}

/* ---------- 3. Real or fake? ---------- */
const QUESTIONS: Question[] = [
  {
    id: 'call',
    name: { en: 'A phone call', bn: 'ফোনকল' },
    options: [
      {
        id: 'send',
        icon: 'money',
        name: { en: 'Send the money', bn: 'টাকা পাঠাই' },
        result: { en: 'The money is gone. The voice was copied.', bn: 'টাকা গেল। কণ্ঠটি ছিল নকল।' },
      },
      {
        id: 'prove',
        icon: 'ask',
        name: { en: 'Ask, “Is it really you?”', bn: 'জিজ্ঞেস করি, “সত্যিই আপনি?”' },
        result: { en: '“Of course!” says the fake voice.', bn: 'নকল কণ্ঠ বলল, “অবশ্যই!”' },
      },
      { id: 'back', icon: 'phone', name: { en: 'Hang up and call my boss', bn: 'ফোন রেখে বসকে কল করি' } },
    ],
    answer: 'back',
    why: { en: 'Your boss says, “I never called you!”', bn: 'বস বললেন, “আমি তো কলই করিনি!”' },
  },
  {
    id: 'video',
    name: { en: 'A video', bn: 'ভিডিও' },
    options: [
      {
        id: 'login',
        icon: 'key',
        name: { en: 'Log in with the link', bn: 'লিংকে লগইন করি' },
        result: { en: 'Now a thief has your password.', bn: 'এখন আপনার পাসওয়ার্ড চোরের হাতে।' },
      },
      {
        id: 'share',
        icon: 'notice',
        name: { en: 'Tell everyone', bn: 'সবাইকে জানাই' },
        result: { en: 'Now your colleagues may click it too.', bn: 'এখন সহকর্মীরাও ক্লিক করতে পারেন।' },
      },
      { id: 'office', icon: 'home', name: { en: 'Ask the office first', bn: 'আগে অফিসে জিজ্ঞেস করি' } },
    ],
    answer: 'office',
    why: { en: 'There is no bonus. The video was fake.', bn: 'কোনো বোনাস নেই। ভিডিওটি ভুয়া।' },
  },
  {
    id: 'law',
    name: { en: 'A letter', bn: 'চিঠি' },
    options: [
      {
        id: 'trust',
        icon: 'reply',
        name: { en: 'Send it', bn: 'পাঠিয়ে দিই' },
        result: {
          en: 'The customer reads the law, and complains.',
          bn: 'গ্রাহক আইনটি পড়ে অভিযোগ করলেন।',
        },
      },
      {
        id: 'sure',
        icon: 'ask',
        name: { en: 'Ask the AI if it is sure', bn: 'এআইকে জিজ্ঞেস করি, “নিশ্চিত?”' },
        result: { en: '“Yes, I am sure!” It is still wrong.', bn: '“হ্যাঁ, নিশ্চিত!” তবু ভুল।' },
      },
      { id: 'read', icon: 'check', name: { en: 'Read section 14 myself', bn: 'নিজে ১৪ ধারা পড়ি' } },
    ],
    answer: 'read',
    why: { en: 'Section 14 says nothing about paying.', bn: '১৪ ধারায় টাকা দেওয়ার কথাই নেই।' },
  },
];

/** The call, the video or the letter. Once the learner answers, the fake shows itself. */
function Scene({ id, answered }: { id: string; answered: boolean }) {
  const { bi } = useT();
  if (id === 'law') {
    return (
      <div className="office-paper ss-letter">
        <p>{bi('Dear customer,', 'প্রিয় গ্রাহক,')}</p>
        <p>
          <mark>{bi('Under section 14 of the law,', 'আইনের ১৪ ধারা অনুযায়ী')}</mark>{' '}
          {bi('you must pay within 7 days.', 'আপনাকে ৭ দিনের মধ্যে টাকা দিতে হবে।')}
        </p>
        <p className="muted">{bi('Drafted by AI', 'এআই-এর খসড়া')}</p>
        {answered && <b className="ss-stamp">{bi('Invented!', 'বানানো!')}</b>}
      </div>
    );
  }
  const call = id === 'call';
  return (
    <div className={call ? 'ss-device ss-call' : 'ss-device'}>
      {answered ? <Robot mood="angry" /> : <Face look="glasses" color="var(--c3)" />}
      <b>
        {answered
          ? bi('Made by AI', 'এআই দিয়ে বানানো')
          : call
            ? bi('Your boss is calling', 'বস কল করছেন')
            : bi('A video from your director', 'পরিচালকের ভিডিও')}
      </b>
      <p className="office-say">
        {call
          ? bi('Send money now. Don’t tell anyone!', 'এখনই টাকা পাঠান। কাউকে বলবেন না!')
          : bi('Everyone gets a bonus! Log in with this link.', 'সবাই বোনাস পাবেন! এই লিংকে লগইন করুন।')}
      </p>
    </div>
  );
}

export function WhatNow() {
  return (
    <Quiz
      questions={QUESTIONS}
      ask={{ en: 'What do you do?', bn: 'আপনি কী করবেন?' }}
      retry={{ en: 'Try again.', bn: 'আবার চেষ্টা করুন।' }}
      scene={({ id }, choice) => <Scene id={id} answered={choice !== undefined} />}
    />
  );
}

/* ---------- 4. Clean a message ---------- */
const SAMPLE: Bi = {
  en: 'Write a reply to Sumi Ahmed. The phone number is 555 014 2378 and the email is customer@example.com. The order is three days late.',
  bn: 'সুমি আহমেদকে একটি উত্তর লেখো। ফোন নম্বর ৫৫৫ ০১৪ ২৩৭৮ আর ইমেইল customer@example.com। অর্ডার তিন দিন দেরি হয়েছে।',
};

export function Cleaner() {
  const { bi, pick, num, lang } = useT();
  const [typed, setTyped] = useState<string | null>(null);
  const value = typed ?? pick(SAMPLE);
  const { text, removed } = cleanText(value.trim(), bi('[email]', '[ইমেইল]'), bi('[number]', '[নম্বর]'));
  return (
    <>
      <Card className="ss-clean">
        <div className="office-fields">
          <label>
            <b>{bi('Your message (it stays on this device)', 'আপনার বার্তা (এই ডিভাইসেই থাকে)')}</b>
            <textarea rows={5} value={value} onChange={(e) => setTyped(e.target.value)} />
          </label>
        </div>
        <p role="status">
          {bi(`Numbers and emails masked: ${removed}.`, `${num(removed)}টি নম্বর ও ইমেইল ঢেকে দেওয়া হয়েছে।`)}
        </p>
      </Card>
      <ReviewRedaction key={JSON.stringify([lang, value])} text={text} />
    </>
  );
}

function ReviewRedaction({ text }: { text: string }) {
  const { bi } = useT();
  const [output, setOutput] = useState(text);
  const [reviewed, setReviewed] = useState(false);
  return (
    <Card title={bi('Partially redacted', 'কিছু তথ্য ঢেকে দেওয়া হয়েছে')}>
      <p>
        {bi(
          'Remove names, addresses, passwords and any remaining private details from this copy.',
          'এই কপি থেকে নাম, ঠিকানা, পাসওয়ার্ড এবং বাকি ব্যক্তিগত তথ্য সরান।',
        )}
      </p>
      <label className="office-fields">
        <b>{bi('Text to review', 'যাচাইয়ের জন্য লেখা')}</b>
        <textarea
          rows={5}
          value={output}
          onChange={(e) => {
            setOutput(e.target.value);
            setReviewed(false);
          }}
        />
      </label>
      <label className="office-confirm">
        <input
          type="checkbox"
          checked={reviewed}
          disabled={!output.trim()}
          onChange={(e) => setReviewed(e.target.checked)}
        />
        {bi(
          'I checked this copy and removed the remaining private details.',
          'এই কপিটি দেখে বাকি ব্যক্তিগত তথ্য সরিয়েছি।',
        )}
      </label>
      <CopyOfficeText
        text={output}
        disabled={!reviewed}
        label={bi('Copy reviewed text', 'যাচাই করা লেখা কপি করুন')}
      />
    </Card>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'lock',
          word: { en: 'Remove', bn: 'সরান' },
          text: { en: 'Take out private details before you paste.', bn: 'পেস্ট করার আগে ব্যক্তিগত তথ্য সরান।' },
        },
        {
          icon: 'check',
          word: { en: 'Check', bn: 'যাচাই' },
          text: { en: 'Look up every law, name and number.', bn: 'প্রতিটি আইন, নাম ও সংখ্যা মিলিয়ে দেখুন।' },
        },
        {
          icon: 'phone',
          word: { en: 'Call back', bn: 'কল ব্যাক' },
          text: {
            en: 'Someone rushes you? Call a number you know.',
            bn: 'কেউ তাড়া দিলে পরিচিত নম্বরে কল করুন।',
          },
        },
      ]}
    />
  );
}
