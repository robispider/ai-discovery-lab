import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot, type IconId } from '../art';
import { Blanks, CopyPrompt, Recall } from '../kit';
import './assistant.css';

/* ---------- 1. The same instructions, every day ---------- */
const AGAIN: Bi = {
  en: 'You write for Green Library. Use simple, friendly words. Keep it under 50 words. End with our phone number.',
  bn: 'তুমি গ্রিন লাইব্রেরির জন্য লেখো। সহজ ও আন্তরিক ভাষা ব্যবহার করো। ৫০ শব্দের মধ্যে লেখো। শেষে আমাদের ফোন নম্বর দাও।',
};
const DAYS = 5;

export function SameAgain() {
  const { bi, pick, num } = useT();
  const [days, setDays] = useState(0);
  const [saved, setSaved] = useState(false);
  const words = pick(AGAIN).split(' ').length;
  return (
    <>
      <Card title={bi('What you type before every letter', 'প্রতিটি চিঠির আগে যা লেখেন')} className="as-pile">
        {saved ? (
          <div className="as-saved office-pop">
            <Robot />
            <p className="office-say office-big">{bi('I remember!', 'আমার মনে আছে!')}</p>
          </div>
        ) : (
          <ol>
            {Array.from({ length: DAYS }, (_, i) => (
              <li key={i} className={i < days ? 'on' : undefined}>
                <small>{bi(`Day ${i + 1}`, `দিন ${num(i + 1)}`)}</small>
                {i < days && <span className="office-prompt office-pop">{pick(AGAIN)}</span>}
              </li>
            ))}
          </ol>
        )}
      </Card>
      <Card title={bi('Words typed', 'মোট শব্দ লিখেছেন')}>
        <p className="as-count office-pop" key={`${days}${saved}`}>
          {num(saved ? words : words * days)}
        </p>
        <p role="status" className="office-big">
          {saved
            ? bi(
                'Save the instructions once. Use them every day.',
                'নির্দেশনা একবার সংরক্ষণ করুন। প্রতিদিন কাজে লাগান।',
              )
            : days === DAYS
              ? bi('The same words, five times!', 'একই কথা, পাঁচবার!')
              : bi('A new day, a new letter.', 'নতুন দিন, নতুন চিঠি।')}
        </p>
        {days < DAYS ? (
          <button type="button" className="btn" onClick={() => setDays(days + 1)}>
            {bi(`Type it on day ${days + 1}`, `${num(days + 1)} নম্বর দিনে লিখুন`)}
          </button>
        ) : (
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSaved(!saved);
              if (saved) setDays(0);
            }}
          >
            {saved ? bi('Start again', 'আবার শুরু') : bi('Save it once', 'একবারে সংরক্ষণ করুন')}
          </button>
        )}
      </Card>
    </>
  );
}

/* ---------- 2. Teach the assistant ---------- */
const LESSONS: { id: string; icon: IconId; name: Bi; rule: Bi }[] = [
  {
    id: 'who',
    icon: 'person',
    name: { en: 'Who we are', bn: 'আমরা কারা' },
    rule: { en: 'You write for Green Library.', bn: 'তুমি গ্রিন লাইব্রেরির জন্য লেখো।' },
  },
  {
    id: 'style',
    icon: 'words',
    name: { en: 'Our style', bn: 'আমাদের ভাষা' },
    rule: { en: 'Use simple, friendly words.', bn: 'সহজ ও আন্তরিক ভাষা ব্যবহার করো।' },
  },
  {
    id: 'phone',
    icon: 'reply',
    name: { en: 'Our contact', bn: 'যোগাযোগ' },
    rule: { en: 'End with: Call 555 0100.', bn: 'শেষে লেখো: ফোন ৫৫৫ ০১০০।' },
  },
  {
    id: 'both',
    icon: 'translate',
    name: { en: 'Two languages', bn: 'দুই ভাষা' },
    rule: { en: 'Write in English and Bangla.', bn: 'বাংলা ও ইংরেজিতে লেখো।' },
  },
];

export function TeachAssistant() {
  const { bi, pick, lang } = useT();
  const [on, setOn] = useState<string[]>([]);
  const has = (id: string) => on.includes(id);
  const letter = (l: 'en' | 'bn') => {
    const t = (en: string, bn: string) => (l === 'en' ? en : bn);
    return [
      has('style')
        ? t(
            'Hello! We are closed this Sunday. See you on Monday!',
            'শুভেচ্ছা! এই রবিবার আমরা বন্ধ। সোমবার দেখা হবে!',
          )
        : t(
            'It is hereby notified that services shall remain suspended on Sunday.',
            'এতদ্বারা জানানো যাচ্ছে যে, রবিবার সেবা কার্যক্রম স্থগিত থাকবে।',
          ),
      has('phone') ? t('Call 555 0100.', 'ফোন ৫৫৫ ০১০০।') : t('Call [phone number].', 'ফোন [নম্বর]।'),
    ].join(' ');
  };
  return (
    <>
      <Card title={bi('Teach it', 'শেখান')} className="as-teach">
        <div className="as-lessons" role="group" aria-label={bi('Instructions', 'নির্দেশনা')}>
          {LESSONS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={has(l.id)}
              onClick={() => setOn(has(l.id) ? on.filter((x) => x !== l.id) : [...on, l.id])}
            >
              <Icon id={l.icon} />
              <b>{pick(l.name)}</b>
              <small>{pick(l.rule)}</small>
            </button>
          ))}
        </div>
        <div className="as-robot">
          <Robot mood={on.length === LESSONS.length ? 'happy' : 'flat'} />
          <div className="as-battery" aria-hidden="true">
            {LESSONS.map((l, i) => (
              <i key={l.id} className={i < on.length ? 'on' : undefined} />
            ))}
          </div>
        </div>
      </Card>
      <Card title={bi('You only ask', 'আপনি শুধু বলেন')}>
        <p className="office-prompt">{bi('Notice: closed on Sunday.', 'নোটিশ: রবিবার বন্ধ।')}</p>
        <div className="office-paper as-notice" key={on.join()} role="status">
          <b>
            {has('who') ? (
              bi('Green Library', 'গ্রিন লাইব্রেরি')
            ) : (
              <Blanks text={bi('[office name]', '[অফিসের নাম]')} />
            )}
          </b>
          <p>
            <Blanks text={letter(lang)} />
          </p>
          {has('both') && (
            <p lang={lang === 'en' ? 'bn' : 'en'}>
              <Blanks text={letter(lang === 'en' ? 'bn' : 'en')} />
            </p>
          )}
        </div>
      </Card>
    </>
  );
}

/* ---------- 3. Test it, then fix it ---------- */
const FIXES: { id: string; name: Bi }[] = [
  { id: 'unsure', name: { en: 'If you don’t know, say so.', bn: 'না জানলে তা বলো।' } },
  { id: 'short', name: { en: 'Answer in one sentence.', bn: 'এক বাক্যে উত্তর দাও।' } },
  { id: 'person', name: { en: 'Pass complaints to a person.', bn: 'অভিযোগ একজন মানুষকে পাঠাও।' } },
  { id: 'emoji', name: { en: 'Sound more excited.', bn: 'আরও উচ্ছ্বাস দেখাও।' } },
];

const TESTS: { id: string; ask: Bi; bad: Bi; fix: string; good: Bi }[] = [
  {
    id: 'park',
    ask: { en: 'Is there parking?', bn: 'গাড়ি রাখার জায়গা আছে?' },
    bad: { en: 'Yes, for 200 cars! (It made that up.)', bn: 'হ্যাঁ, ২০০ গাড়ির! (বানিয়ে বলেছে।)' },
    fix: 'unsure',
    good: {
      en: 'I don’t know. Please ask the front desk.',
      bn: 'আমি জানি না। অনুগ্রহ করে ফ্রন্ট ডেস্কে জিজ্ঞেস করুন।',
    },
  },
  {
    id: 'open',
    ask: { en: 'When do you open?', bn: 'কখন খোলেন?' },
    bad: {
      en: 'What a good question! Opening hours matter to every library. Since early times, readers have…',
      bn: 'চমৎকার প্রশ্ন! প্রতিটি লাইব্রেরির জন্য সময়সূচি জরুরি। প্রাচীনকাল থেকে পাঠকেরা…',
    },
    fix: 'short',
    good: { en: 'We open at 9 am.', bn: 'আমরা সকাল ৯টায় খুলি।' },
  },
  {
    id: 'angry',
    ask: { en: 'Your staff shouted at me!', bn: 'আপনাদের কর্মী আমাকে ধমক দিয়েছেন!' },
    bad: { en: 'Please read our rules on page 4.', bn: 'চার নম্বর পাতায় আমাদের নিয়ম পড়ুন।' },
    fix: 'person',
    good: {
      en: 'I am sorry. Our manager will call you today.',
      bn: 'আমি দুঃখিত। আমাদের ব্যবস্থাপক আজই আপনাকে ফোন করবেন।',
    },
  },
];

export function TestAssistant() {
  const { bi, pick, num } = useT();
  const [current, setCurrent] = useState(0);
  const [tried, setTried] = useState<Record<string, string>>({});
  const test = TESTS[current];
  const choice = tried[test.id];
  const fixed = choice === test.fix;
  return (
    <Card className="as-test">
      <div className="office-choices" role="group" aria-label={bi('Tests', 'পরীক্ষা')}>
        {TESTS.map((t, i) => (
          <button key={t.id} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
            {bi(`Test ${i + 1}`, `পরীক্ষা ${num(i + 1)}`)}
            {tried[t.id] === t.fix && ' ✓'}
          </button>
        ))}
      </div>
      <div className="as-chat">
        <Robot mood={fixed ? 'happy' : 'angry'} />
        <div key={`${test.id}${fixed}`}>
          <p className="office-prompt">{pick(test.ask)}</p>
          <p className="office-say office-pop" role="status">
            {pick(fixed ? test.good : test.bad)}
          </p>
        </div>
      </div>
      <b>
        {fixed
          ? bi('Fixed! It will follow this rule from now on.', 'ঠিক হয়েছে! এখন থেকে এই নিয়ম মানবে।')
          : choice
            ? bi('That does not help. Try another rule.', 'এতে কাজ হলো না। অন্য নিয়ম দিন।')
            : bi('Which rule would fix this?', 'কোন নিয়মে এটি ঠিক হবে?')}
      </b>
      <div className="office-options long" role="group" aria-label={bi('Rules', 'নিয়ম')}>
        {FIXES.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={choice === f.id}
            className={choice === f.id ? (fixed ? 'right' : 'wrong') : undefined}
            onClick={() => setTried({ ...tried, [test.id]: f.id })}
          >
            {pick(f.name)}
          </button>
        ))}
      </div>
    </Card>
  );
}

/* ---------- 4. Your own assistant ---------- */
const FIELDS: { id: string; icon: IconId; name: Bi; start: Bi }[] = [
  {
    id: 'job',
    icon: 'person',
    name: { en: 'Its job', bn: 'কাজ' },
    start: {
      en: 'You write notices and emails for our office.',
      bn: 'তুমি আমাদের অফিসের নোটিশ ও ইমেইল লেখো।',
    },
  },
  {
    id: 'style',
    icon: 'words',
    name: { en: 'Its style', bn: 'ভাষা' },
    start: {
      en: 'Use simple, polite words. Stay under 100 words.',
      bn: 'সহজ ও ভদ্র ভাষায়, ১০০ শব্দের মধ্যে লেখো।',
    },
  },
  {
    id: 'always',
    icon: 'check',
    name: { en: 'Always', bn: 'সব সময়' },
    start: { en: 'Ask me if a date or name is missing.', bn: 'তারিখ বা নাম না থাকলে আমাকে জিজ্ঞেস করো।' },
  },
  {
    id: 'never',
    icon: 'lock',
    name: { en: 'Never', bn: 'কখনো নয়' },
    start: { en: 'Never invent facts, names or rules.', bn: 'কখনো তথ্য, নাম বা নিয়ম বানিয়ে লিখো না।' },
  },
];

export function AssistantMaker() {
  const { bi, pick } = useT();
  const [name, setName] = useState<string | null>(null);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const shown = name ?? bi('Letter Helper', 'চিঠি সহকারী');
  const rules = FIELDS.map((f) => (typed[f.id] ?? pick(f.start)).trim()).filter(Boolean);
  return (
    <>
      <Card className="as-own">
        <div className="as-badge">
          <Robot mood={rules.length === FIELDS.length ? 'happy' : 'flat'} />
          <input
            value={shown}
            maxLength={20}
            aria-label={bi('Name of your assistant', 'সহকারীর নাম')}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="office-fields">
          {FIELDS.map((f) => (
            <label key={f.id}>
              <b>
                <Icon id={f.icon} /> {pick(f.name)}
              </b>
              <textarea
                rows={1}
                value={typed[f.id] ?? pick(f.start)}
                onChange={(e) => setTyped({ ...typed, [f.id]: e.target.value })}
              />
            </label>
          ))}
        </div>
      </Card>
      <CopyPrompt title={bi('Its instructions', 'এর নির্দেশনা')} text={rules.join('\n')} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'save',
          word: { en: 'Save once', bn: 'একবার সংরক্ষণ' },
          text: { en: 'Put your usual instructions in one place.', bn: 'নিয়মিত নির্দেশনাগুলো এক জায়গায় রাখুন।' },
        },
        {
          icon: 'bolt',
          word: { en: 'Test', bn: 'পরীক্ষা' },
          text: {
            en: 'Ask hard questions, then add a rule for each mistake.',
            bn: 'কঠিন প্রশ্ন করুন, প্রতিটি ভুলের জন্য নিয়ম যোগ করুন।',
          },
        },
        {
          icon: 'lock',
          word: { en: 'Protect', bn: 'সুরক্ষা' },
          text: {
            en: 'Keep private details out of its instructions and files.',
            bn: 'নির্দেশনা ও ফাইলে ব্যক্তিগত তথ্য রাখবেন না।',
          },
        },
      ]}
    />
  );
}
