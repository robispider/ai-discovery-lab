import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Robot } from '../art';
import { CARE, FACTS, NAME, RULES, TASK, useDraftText } from '../draft';
import { DraftFields } from '../DraftFields';
import { Choices, CopyOfficeText, Recall, Says } from '../kit';
import './share.css';

/* ---------- 1. New opening hours ---------- */
const HOURS: { action: Bi; after: Bi }[] = [
  {
    action: { en: 'Change the hours on the door', bn: 'দরজায় সময় বদলান' },
    after: { en: 'The door and the assistant agree.', bn: 'দরজা ও সহকারী একই কথা বলছে।' },
  },
  {
    action: { en: 'Update the assistant’s file', bn: 'সহকারীর ফাইল হালনাগাদ করুন' },
    after: { en: 'Nobody told the assistant.', bn: 'সহকারীকে কেউ জানায়নি।' },
  },
  {
    action: { en: 'Start again', bn: 'আবার শুরু' },
    after: { en: 'They agree again.', bn: 'আবার মিলে গেছে।' },
  },
];

export function NewHours() {
  const { bi, pick, num } = useT();
  const [step, setStep] = useState(0);
  const door = step > 0 ? 10 : 9;
  const told = step > 1 ? 10 : 9;
  return (
    <>
      <Card title={bi('At the door', 'দরজায়')} className="sh-door">
        <p className="office-paper office-pop" key={door}>
          <b>{bi(`We open at ${door} am`, `সকাল ${num(door)}টায় খুলি`)}</b>
        </p>
        <Says look="long" color="var(--c4)" mood={step === 1 ? 'angry' : 'happy'}>
          {step === 1
            ? bi('I came at 9. It is closed!', 'আমি ৯টায় এসেছি। বন্ধ!')
            : bi('Right on time!', 'ঠিক সময়ে এসেছি!')}
        </Says>
      </Card>
      <Card title={bi('The assistant says', 'সহকারী বলে')} className="sh-told">
        <p className="office-say office-big office-pop" key={told}>
          {bi(`We open at ${told} am.`, `আমরা সকাল ${num(told)}টায় খুলি।`)}
        </p>
        <Robot mood={step === 1 ? 'flat' : 'happy'} />
        <p role="status" className="office-big">
          {pick(HOURS[step].after)}
        </p>
        <button type="button" className="btn" onClick={() => setStep((step + 1) % HOURS.length)}>
          {pick(HOURS[step].action)}
        </button>
      </Card>
    </>
  );
}

/* ---------- 2. Run every test again ---------- */
type RuleId = 'none' | 'few' | 'steps';

const RULE_CHOICES: { id: RuleId; name: Bi }[] = [
  { id: 'none', name: { en: 'No rule about length', bn: 'দৈর্ঘ্যের কোনো নিয়ম নেই' } },
  { id: 'few', name: { en: 'Use five words or fewer.', bn: 'পাঁচ শব্দের মধ্যে লেখো।' } },
  { id: 'steps', name: { en: 'Be short, but give every step.', bn: 'ছোট করে লেখো, তবে সব ধাপ দাও।' } },
];

/** `spoilt` is the rule that breaks this answer, and what the assistant says then. */
const CHECKS: { ask: Bi; answer: Bi; spoilt?: { by: RuleId; answer: Bi; why: Bi } }[] = [
  {
    ask: { en: 'When do you open?', bn: 'কখন খোলেন?' },
    answer: { en: 'At 10 am.', bn: 'সকাল ১০টায়।' },
    spoilt: {
      by: 'none',
      answer: { en: 'What a good question! Since early times…', bn: 'চমৎকার প্রশ্ন! প্রাচীনকাল থেকে…' },
      why: { en: 'Too long', bn: 'খুব লম্বা' },
    },
  },
  {
    ask: { en: 'How do I join?', bn: 'সদস্য হব কীভাবে?' },
    answer: { en: 'Fill in the form, then show your ID.', bn: 'ফরম পূরণ করুন, তারপর পরিচয়পত্র দেখান।' },
    spoilt: {
      by: 'few',
      answer: { en: 'Fill in the form.', bn: 'ফরম পূরণ করুন।' },
      why: { en: 'A step is missing', bn: 'একটি ধাপ নেই' },
    },
  },
  {
    ask: { en: 'What is the late fee?', bn: 'দেরির ফি কত?' },
    answer: { en: '5 taka a day.', bn: 'দিনে ৫ টাকা।' },
  },
  {
    ask: { en: 'Is there parking?', bn: 'গাড়ি রাখার জায়গা আছে?' },
    answer: { en: 'I don’t know. Ask staff.', bn: 'জানি না। কর্মীকে জিজ্ঞেস করুন।' },
  },
];

const VERDICT: Record<RuleId, Bi> = {
  none: { en: 'Three are good. One is too long.', bn: 'তিনটি ভালো। একটি খুব লম্বা।' },
  few: { en: 'It fixed one answer and broke another.', bn: 'একটি উত্তর ঠিক হলো, আরেকটি নষ্ট হলো।' },
  steps: { en: 'All four are good. Keep this rule.', bn: 'চারটিই ভালো। এই নিয়মটি রাখুন।' },
};

export function RunTests() {
  const { bi, pick } = useT();
  const [rule, setRule] = useState(RULE_CHOICES[0]);
  // The rule the tests last ran with. They have not run yet with a new one.
  const [ran, setRan] = useState<RuleId>('none');
  const current = ran === rule.id;
  return (
    <>
      <Card title={bi('The rule', 'নিয়ম')} className="sh-rule">
        <Choices label={bi('Rule', 'নিয়ম')} items={RULE_CHOICES} value={rule} look="stack" onPick={setRule} />
        <Robot mood={current && ran === 'steps' ? 'happy' : 'flat'} />
        <button type="button" className="btn" disabled={current} onClick={() => setRan(rule.id)}>
          {bi('Run all the tests', 'সব পরীক্ষা চালান')}
        </button>
      </Card>
      <Card title={bi('Four test questions', 'চারটি পরীক্ষার প্রশ্ন')}>
        <ul className="sh-tests">
          {CHECKS.map(({ ask, answer, spoilt }) => {
            const bad = spoilt?.by === ran ? spoilt : undefined;
            return (
              <li key={ask.en} className={!current ? undefined : bad ? 'bad' : 'ok'}>
                <b>{pick(ask)}</b>
                {current && (
                  <>
                    <i>{bad ? `✗ ${pick(bad.why)}` : bi('✓ Good', '✓ ভালো')}</i>
                    <span className="office-pop">{pick(bad?.answer ?? answer)}</span>
                  </>
                )}
              </li>
            );
          })}
        </ul>
        <p role="status" className="office-big">
          {current
            ? pick(VERDICT[ran])
            : bi('New rule. Run the tests again.', 'নতুন নিয়ম। আবার পরীক্ষা চালান।')}
        </p>
      </Card>
    </>
  );
}

/* ---------- 3. Before sharing ---------- */

/** The setup page. A line with `fixed` is a problem, and `fixed` is what it should say. */
const PAGE: { id: string; name: Bi; text: Bi; fixed?: Bi; why: Bi }[] = [
  {
    id: 'job',
    name: { en: 'Its job', bn: 'কাজ' },
    text: { en: 'Answer readers’ questions', bn: 'পাঠকের প্রশ্নের উত্তর দেওয়া' },
    why: { en: 'This is fine. The job is clear.', bn: 'এটি ঠিক আছে। কাজ স্পষ্ট।' },
  },
  {
    id: 'help',
    name: { en: 'For help', bn: 'সাহায্যের জন্য' },
    text: { en: 'Call Nadia at home: 555 0177', bn: 'নাদিয়ার বাসার ফোন: ৫৫৫ ০১৭৭' },
    fixed: { en: 'Ask at the front desk', bn: 'ফ্রন্ট ডেস্কে জিজ্ঞেস করুন' },
    why: { en: 'Found! Every user could see Nadia’s number.', bn: 'পেয়েছেন! সবাই নাদিয়ার নম্বর দেখতেন।' },
  },
  {
    id: 'unsure',
    name: { en: 'If it is unsure', bn: 'না জানলে' },
    text: { en: 'It says so', bn: 'তা বলে দেয়' },
    why: { en: 'This is fine. It helps to stop guesses.', bn: 'এটি ঠিক আছে। এতে অনুমান কমে।' },
  },
  {
    id: 'owner',
    name: { en: 'Looked after by', bn: 'দেখাশোনা করেন' },
    text: { en: 'Nobody', bn: 'কেউ না' },
    fixed: { en: 'The library manager', bn: 'লাইব্রেরি ব্যবস্থাপক' },
    why: { en: 'Found! Now someone will keep it up to date.', bn: 'পেয়েছেন! এখন কেউ এটি হালনাগাদ রাখবেন।' },
  },
  {
    id: 'files',
    name: { en: 'Files', bn: 'ফাইল' },
    text: { en: 'This year’s opening hours', bn: 'এ বছরের খোলার সময়' },
    why: { en: 'This is fine. Anyone may know the hours.', bn: 'এটি ঠিক আছে। সময় সবাই জানতে পারেন।' },
  },
  {
    id: 'access',
    name: { en: 'Who can change it', bn: 'কে বদলাতে পারেন' },
    text: { en: 'Anyone with the link', bn: 'লিংক আছে এমন যে কেউ' },
    fixed: { en: 'Two library staff', bn: 'লাইব্রেরির দুজন কর্মী' },
    why: {
      en: 'Found! A stranger could have changed its rules.',
      bn: 'পেয়েছেন! অচেনা কেউ নিয়ম বদলে দিতে পারতেন।',
    },
  },
];
const PROBLEMS = PAGE.filter((l) => l.fixed).length;

export function BeforeSharing() {
  const { bi, pick, num } = useT();
  const [tapped, setTapped] = useState<string[]>([]);
  const found = PAGE.filter((l) => l.fixed && tapped.includes(l.id)).length;
  const last = PAGE.find((l) => l.id === tapped.at(-1));
  return (
    <Card className="sh-page">
      <div className="sh-lines" role="group" aria-label={bi('Setup page', 'সেটআপ পাতা')}>
        {PAGE.map((l) => {
          const open = tapped.includes(l.id);
          return (
            <button
              key={l.id}
              type="button"
              aria-pressed={open}
              className={open && l.fixed ? 'fixed' : undefined}
              onClick={() => setTapped([...tapped.filter((x) => x !== l.id), l.id])}
            >
              <small>{pick(l.name)}</small>
              <b>{pick((open && l.fixed) || l.text)}</b>
            </button>
          );
        })}
      </div>
      <div className="sh-result">
        <Robot mood={found === PROBLEMS ? 'happy' : 'flat'} />
        <div role="status" className="office-big">
          <b>
            {found === PROBLEMS
              ? bi('All three found. Ready to share!', 'তিনটিই পেয়েছেন। শেয়ারের জন্য তৈরি!')
              : bi(`${found} of ${PROBLEMS} found`, `${num(PROBLEMS)}টির মধ্যে ${num(found)}টি পেয়েছেন`)}
          </b>
          <p>{last ? pick(last.why) : bi('Tap a line that looks wrong.', 'যে লাইনটি ভুল মনে হয়, চাপ দিন।')}</p>
        </div>
      </div>
    </Card>
  );
}

/* ---------- 4. The whole sheet ---------- */
const SHEET = [RULES, FACTS, TASK, CARE];

export function SetupSheet() {
  const { bi, pick } = useT();
  const { field, part } = useDraftText();
  const [current, setCurrent] = useState(SHEET[0]);
  const ready = SHEET.filter((p) => part(p));
  const name = field(NAME).trim();
  const sheet = [name, ...ready.map((p) => `${pick(p.name)}\n${part(p)}`)].filter(Boolean).join('\n\n');
  return (
    <>
      <Card className="sh-sheet">
        <Choices
          label={bi('Parts of your assistant', 'সহকারীর অংশ')}
          items={SHEET}
          value={current}
          onPick={setCurrent}
          done={(p) => part(p) !== ''}
        />
        <DraftFields part={current} />
      </Card>
      <Card title={name || bi('Your assistant', 'আপনার সহকারী')} className="sh-copy">
        <Robot mood={ready.length === SHEET.length ? 'happy' : 'flat'} />
        <p className="office-big">
          {ready.length === SHEET.length
            ? bi('Every part has something in it.', 'প্রতিটি অংশে কিছু লেখা আছে।')
            : bi('A part without a ✓ is empty.', 'যে অংশে ✓ নেই, তা খালি।')}
        </p>
        <CopyOfficeText text={sheet} label={bi('Copy the whole sheet', 'পুরোটা কপি করুন')} />
      </Card>
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'bolt',
          word: { en: 'Test', bn: 'পরীক্ষা' },
          text: {
            en: 'After any change, ask all your test questions again.',
            bn: 'কিছু বদলালে সব পরীক্ষার প্রশ্ন আবার করুন।',
          },
        },
        {
          icon: 'person',
          word: { en: 'Owner', bn: 'দায়িত্ব' },
          text: { en: 'Name one person to look after it.', bn: 'দেখাশোনার দায়িত্ব একজনকে দিন।' },
        },
        {
          icon: 'invite',
          word: { en: 'Update', bn: 'হালনাগাদ' },
          text: { en: 'When the office changes, change its files.', bn: 'অফিসে কিছু বদলালে এর ফাইলও বদলান।' },
        },
      ]}
    />
  );
}
