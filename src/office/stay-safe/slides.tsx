import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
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

function MessageTrip() {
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

const APPLICATION: { id: string; label: Bi; value: Bi; review?: boolean }[] = [
  {
    id: 'name',
    label: { en: 'Name', bn: 'নাম' },
    value: { en: 'Sumi Ahmed', bn: 'সুমি আহমেদ' },
    review: true,
  },
  {
    id: 'case',
    label: { en: 'Case identifier', bn: 'আবেদনের পরিচিতি' },
    value: { en: 'TRAIN-A17', bn: 'TRAIN-A17' },
    review: true,
  },
  {
    id: 'address',
    label: { en: 'Address', bn: 'ঠিকানা' },
    value: { en: 'Flat B, Example Lane', bn: 'ফ্ল্যাট বি, উদাহরণ লেন' },
    review: true,
  },
  {
    id: 'email',
    label: { en: 'Email', bn: 'ইমেইল' },
    value: { en: 'customer@example.com', bn: 'customer@example.com' },
  },
  { id: 'phone', label: { en: 'Phone', bn: 'ফোন' }, value: { en: '555 014 2378', bn: '৫৫৫ ০১৪ ২৩৭৮' } },
  {
    id: 'history',
    label: { en: 'Earlier email', bn: 'আগের ইমেইল' },
    value: { en: 'Please reply after my medical visit.', bn: 'চিকিৎসকের কাছে যাওয়ার পর আমাকে উত্তর দিন।' },
    review: true,
  },
  {
    id: 'request',
    label: { en: 'Request', bn: 'অনুরোধ' },
    value: { en: 'Which form should I use to request information?', bn: 'তথ্য চাইতে কোন ফরম ব্যবহার করব?' },
  },
];

export function WholeMessage() {
  const { bi, pick } = useT();
  const [trip, setTrip] = useState(false);
  const [preview, setPreview] = useState(false);
  return (
    <>
      <div
        className="office-choices ss-modes"
        role="group"
        aria-label={bi('Safety example', 'নিরাপত্তার উদাহরণ')}
      >
        <button type="button" aria-pressed={!trip} onClick={() => setTrip(false)}>
          {bi('Compare forms', 'ফরম মিলিয়ে দেখুন')}
        </button>
        <button type="button" aria-pressed={trip} onClick={() => setTrip(true)}>
          {bi('Follow the message', 'বার্তাটি কোথায় যায় দেখুন')}
        </button>
      </div>
      {trip ? (
        <MessageTrip />
      ) : (
        <>
          <Card title={bi('Blank public service form', 'খালি প্রকাশ্য সেবা ফরম')}>
            <ul className="office-list">
              {APPLICATION.filter(({ id }) => id !== 'history').map(({ id, label }) => (
                <li key={id}>
                  {pick(label)} — {bi('blank', 'খালি')}
                </li>
              ))}
            </ul>
            <p>
              {bi(
                'Use a public template to ask what information is required.',
                'কোন তথ্য লাগে জানতে প্রকাশ্য নমুনা ফরম ব্যবহার করুন।',
              )}
            </p>
          </Card>
          <Card title={bi('Filled application — fictional', 'পূরণ করা আবেদন — কাল্পনিক')}>
            <dl className="office-guide ss-application">
              {APPLICATION.map(({ id, label, value }) => (
                <div key={id}>
                  <dt>{pick(label)}</dt>
                  <dd>{pick(value)}</dd>
                </div>
              ))}
            </dl>
            <button
              className="btn"
              type="button"
              aria-expanded={preview}
              onClick={() => setPreview(!preview)}
            >
              {bi('Show what stays in the prompt', 'প্রম্পটে কী রাখবেন দেখুন')}
            </button>
            {preview && (
              <p className="office-say office-pop">{pick(APPLICATION[APPLICATION.length - 1].value)}</p>
            )}
          </Card>
        </>
      )}
    </>
  );
}

export function RemoveDetails() {
  const { bi, pick, num } = useT();
  const [removed, setRemoved] = useState<string[]>([]);
  const left = APPLICATION.filter(({ id, review }) => review && !removed.includes(id)).length;
  return (
    <>
      <Card title={bi('What masking catches', 'স্বয়ংক্রিয়ভাবে যা ঢাকা পড়ে')}>
        <p>
          {bi(
            'The text masker detects email addresses and many long numbers.',
            'টেক্সট মাস্কার ইমেইল ও অনেক দীর্ঘ নম্বর শনাক্ত করে।',
          )}
        </p>
        <p>
          {bi(
            'Read the masked application. Remove the remaining private details, including information from earlier mail.',
            'ঢাকা তথ্যসহ আবেদনটি পড়ুন। আগের ইমেইলের তথ্যসহ বাকি ব্যক্তিগত তথ্য সরান।',
          )}
        </p>
        <div className="ss-review-visual">
          <Robot mood={left ? 'flat' : 'happy'} />
          <div className="ss-locks" aria-hidden="true">
            {APPLICATION.filter(({ review }) => review).map(({ id }) => (
              <span key={id} className={removed.includes(id) ? 'on' : undefined}>
                <Icon id="lock" />
              </span>
            ))}
          </div>
        </div>
      </Card>
      <Card title={bi('Partially masked application', 'কিছু তথ্য ঢাকা আবেদন')}>
        <dl className="office-guide ss-application ss-message">
          {APPLICATION.map(({ id, label, value, review }) => (
            <div key={id}>
              <dt>{pick(label)}</dt>
              <dd>
                {review ? (
                  <button
                    type="button"
                    aria-label={
                      pick(label) +
                      ' — ' +
                      (removed.includes(id) ? bi('Removed', 'সরানো হয়েছে') : pick(value))
                    }
                    aria-pressed={removed.includes(id)}
                    onClick={() =>
                      setRemoved((before) =>
                        before.includes(id) ? before.filter((item) => item !== id) : [...before, id],
                      )
                    }
                  >
                    {removed.includes(id) ? bi('Removed', 'সরানো হয়েছে') : pick(value)}
                  </button>
                ) : (
                  cleanText(pick(value), bi('[email]', '[ইমেইল]'), bi('[number]', '[নম্বর]')).text
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p role="status">
          {left
            ? bi(
                left + ' private details left for manual review.',
                num(left) + 'টি ব্যক্তিগত তথ্য নিজে সরাতে হবে।',
              )
            : bi(
                'Only the general question is needed for the reply. Leave out the masked fields, too.',
                'উত্তরের জন্য শুধু সাধারণ প্রশ্নটি দরকার। ঢাকা ঘরগুলোও বাদ দিন।',
              )}
        </p>
      </Card>
    </>
  );
}

const QUESTIONS: (Question & { task?: Bi })[] = [
  {
    id: 'form',
    name: { en: 'Public form', bn: 'প্রকাশ্য ফরম' },
    task: {
      en: 'I want to identify the required fields on a service form.',
      bn: 'সেবা ফরমে কোন ঘরগুলো পূরণ করতে হয় তা জানতে চাই।',
    },
    options: [
      { id: 'public', name: { en: 'Use the blank public form', bn: 'খালি প্রকাশ্য ফরম ব্যবহার করুন' } },
      { id: 'filled', name: { en: 'Attach the filled application', bn: 'পূরণ করা আবেদন সংযুক্ত করুন' } },
    ],
    answer: 'public',
    why: {
      en: 'The blank form shows the required fields without exposing a person’s application.',
      bn: 'খালি ফরমে প্রয়োজনীয় ঘরগুলো দেখা যায় এবং কারও আবেদন প্রকাশ পায় না।',
    },
  },
  {
    id: 'reply',
    name: { en: 'Citizen reply', bn: 'নাগরিককে উত্তর' },
    task: {
      en: 'A long email thread contains one question about finding the right form.',
      bn: 'দীর্ঘ ইমেইল আলাপে সঠিক ফরম খোঁজা নিয়ে একটি প্রশ্ন আছে।',
    },
    options: [
      { id: 'email', name: { en: 'Copy the full email thread', bn: 'পুরো ইমেইল আলাপ কপি করুন' } },
      { id: 'retype', name: { en: 'Retype only the general question', bn: 'শুধু সাধারণ প্রশ্নটি আবার লিখুন' } },
    ],
    answer: 'retype',
    why: {
      en: 'The question is enough to draft a general reply. Leave out old mail and case details.',
      bn: 'সাধারণ উত্তর লেখার জন্য প্রশ্নটাই যথেষ্ট। পুরোনো ইমেইল ও আবেদনের ব্যক্তিগত তথ্য বাদ দিন।',
    },
  },
  {
    id: 'restricted',
    name: { en: 'Restricted scan', bn: 'সীমিত প্রবেশাধিকারের স্ক্যান' },
    task: {
      en: 'A restricted file contains a scan of a completed application.',
      bn: 'সীমিত প্রবেশাধিকারের ফাইলে একটি পূরণ করা আবেদনের স্ক্যান আছে।',
    },
    options: [
      { id: 'replace', name: { en: 'Upload it after removing the name', bn: 'নাম সরিয়ে আপলোড করুন' } },
      {
        id: 'approved',
        name: { en: 'Keep it in the office-approved workflow', bn: 'অফিসের অনুমোদিত কর্মপ্রবাহে রাখুন' },
      },
    ],
    answer: 'approved',
    why: {
      en: 'A restricted record still needs the approved process. A name is only one identifying detail.',
      bn: 'সীমিত প্রবেশাধিকারের নথিতে অনুমোদিত প্রক্রিয়াই অনুসরণ করতে হবে। নাম পরিচয় জানা যায় এমন তথ্যের শুধু একটি অংশ।',
    },
  },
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
  const { pick } = useT();
  return (
    <Quiz
      questions={QUESTIONS}
      ask={{ en: 'What do you do?', bn: 'আপনি কী করবেন?' }}
      retry={{ en: 'Try again.', bn: 'আবার চেষ্টা করুন।' }}
      scene={({ id, task }, choice) =>
        task ? (
          <p className="office-paper">{pick(task)}</p>
        ) : (
          <Scene id={id} answered={choice !== undefined} />
        )
      }
    />
  );
}

/* ---------- 4. Clean a message ---------- */
const REQUEST: Bi = {
  en: 'Draft a short citizen reply explaining how to find the information request form. Use the verified charter row.',
  bn: 'তথ্য চাওয়ার ফরম কোথায় পাওয়া যায় তা জানিয়ে নাগরিককে একটি ছোট উত্তর লেখো। চার্টারের যাচাই করা সারি ব্যবহার করো।',
};

export function Cleaner() {
  const { bi, pick, num, lang } = useT();
  const [typed, setTyped] = useState<string | null>(null);
  const value =
    typed ??
    [
      pick(REQUEST),
      ...APPLICATION.filter(({ id }) => id !== 'request').map(
        ({ label, value }) => pick(label) + ' — ' + pick(value),
      ),
    ].join('\n');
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
    <Card title={bi('Partially redacted', 'কিছু তথ্য ঢেকে দেওয়া হয়েছে')} className="ss-review">
      <p>
        {bi(
          'Keep only the general request. Remove names, case details, addresses and earlier email.',
          'শুধু সাধারণ অনুরোধটি রাখুন। নাম, আবেদনের তথ্য, ঠিকানা ও আগের ইমেইল বাদ দিন।',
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
          text: {
            en: 'Check the text, attachment contents and earlier mail before sharing.',
            bn: 'শেয়ার করার আগে লেখা, সংযুক্তি ও আগের ইমেইল দেখুন।',
          },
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
