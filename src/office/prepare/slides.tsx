import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, type IconId } from '../art';
import { FORMAT, INFO, RULES, useDraftText, type DraftPart } from '../draft';
import { DraftFields } from '../DraftFields';
import { Choices, CopyPrompt, Quiz, Recall, type Option, type Question } from '../kit';
import { Notice } from '../Notice';
import { ALL, PARTS, REQUEST } from '../sample';
import './prepare.css';

/* ---------- 1. A rule that is too vague ---------- */
const TRIES: { id: string; name: Bi; paper: Bi; note: Bi }[] = [
  {
    id: 'vague',
    name: { en: 'Write well.', bn: 'ভালো করে লেখো।' },
    paper: {
      en: 'We are pleased to inform our valued citizens that a vaccination programme for children will be organised on the coming Sunday.',
      bn: 'সম্মানিত এলাকাবাসীর সদয় অবগতির জন্য জানানো যাচ্ছে যে, আগামী রবিবার শিশুদের জন্য টিকাদান কর্মসূচির আয়োজন করা হয়েছে।',
    },
    note: { en: 'It cannot know what “well” means to you.', bn: '“ভালো” বলতে আপনি কী বোঝান, এটি জানে না।' },
  },
  {
    id: 'clear',
    name: { en: 'Use simple words, in one sentence.', bn: 'সহজ ভাষায়, এক বাক্যে লেখো।' },
    paper: { en: 'Children get vaccines on Sunday.', bn: 'রবিবার শিশুদের টিকা দেওয়া হবে।' },
    note: { en: 'Now it knows exactly what to do.', bn: 'এখন এটি জানে ঠিক কী করতে হবে।' },
  },
];

export function VagueRule() {
  const { bi, pick } = useT();
  const [rule, setRule] = useState(TRIES[0]);
  return (
    <>
      <Card title={bi('Your rule', 'আপনার নিয়ম')}>
        <Choices label={bi('Rules', 'নিয়ম')} items={TRIES} value={rule} onPick={setRule} look="stack" />
        <p role="status" className="office-big">
          {pick(rule.note)}
        </p>
      </Card>
      <Card title={bi('The vaccine notice', 'টিকার নোটিশ')}>
        <p className="office-paper office-big office-pop" key={rule.id}>
          {pick(rule.paper)}
        </p>
      </Card>
    </>
  );
}

/* ---------- 2. Inside a finished project ---------- */
export function LookInside() {
  const { bi, pick } = useT();
  const [part, setPart] = useState(PARTS[0]);
  return (
    <>
      <Card title={bi('Inside the project', 'Project-এর ভেতরে')}>
        <div className="sample-parts" role="group" aria-label={bi('Parts of the project', 'Project-এর অংশ')}>
          {PARTS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`part-${p.id}`}
              aria-pressed={p === part}
              onClick={() => setPart(p)}
            >
              <Icon id={p.icon} />
              <b>{pick(p.name)}</b>
            </button>
          ))}
        </div>
        <ul className={`office-list pp-lines part-${part.id}`}>
          {part.lines.map((l) => (
            <li key={l.en}>{pick(l)}</li>
          ))}
        </ul>
      </Card>
      <Card title={bi('Find it in the notice', 'নোটিশে খুঁজে দেখুন')}>
        <p className="office-prompt">{pick(REQUEST)}</p>
        <div className={`pp-only-${part.id}`}>
          <Notice has={ALL} />
        </div>
      </Card>
    </>
  );
}

/* ---------- 3. Where does it go? ---------- */
const PLACES: Option[] = [
  ...PARTS.map(({ id, icon, name }) => ({ id, icon, name })),
  { id: 'out', icon: 'lock', name: { en: 'Keep it out', bn: 'দেব না' } },
];

const THINGS: (Question & { text: Bi })[] = [
  {
    id: 'fee',
    name: { en: 'Fee', bn: 'ফি' },
    text: { en: 'Birth registration at age 2: 25 taka', bn: '২ বছর বয়সে জন্ম নিবন্ধন: ২৫ টাকা' },
    answer: 'info',
    why: { en: 'It is a fact about your service.', bn: 'এটি আপনার সেবার একটি তথ্য।' },
  },
  {
    id: 'polite',
    name: { en: 'Polite words', bn: 'ভদ্র ভাষা' },
    text: { en: 'Always be polite to citizens.', bn: 'নাগরিকের সঙ্গে সব সময় ভদ্র ভাষায় লেখো।' },
    answer: 'rules',
    why: { en: 'It says how to write.', bn: 'কীভাবে লিখতে হবে, এটি তা বলে।' },
  },
  {
    id: 'decisions',
    name: { en: 'Minutes', bn: 'কার্যবিবরণী' },
    text: {
      en: 'Minutes: date, people present, then numbered decisions',
      bn: 'কার্যবিবরণী: তারিখ, উপস্থিতি, তারপর নম্বরসহ সিদ্ধান্ত',
    },
    answer: 'format',
    why: { en: 'It says what the paper looks like.', bn: 'কাগজটি কেমন হবে, এটি তা বলে।' },
  },
  {
    id: 'nid',
    name: { en: 'Allowance list', bn: 'ভাতার তালিকা' },
    text: {
      en: 'Old-age allowance: names, NID and bKash numbers',
      bn: 'বয়স্ক ভাতা: নাম, এনআইডি ও বিকাশ নম্বর',
    },
    answer: 'out',
    why: { en: 'These details belong to the citizens.', bn: 'এগুলো নাগরিকদের ব্যক্তিগত তথ্য।' },
  },
];

export function WhereItGoes() {
  const { pick } = useT();
  return (
    <Quiz
      questions={THINGS}
      options={PLACES}
      ask={{ en: 'Where does it go?', bn: 'এটি কোথায় যাবে?' }}
      retry={{
        en: 'Try again. Is it about writing, layout or your office?',
        bn: 'আবার চেষ্টা করুন। এটি লেখার ধরন, সাজানো, নাকি অফিসের তথ্য?',
      }}
      scene={({ text }) => <p className="office-paper office-big pp-thing">{pick(text)}</p>}
    />
  );
}

/* ---------- 4. Your own ---------- */
const MINE: (DraftPart & { icon: IconId })[] = [RULES, FORMAT, INFO].map((p, i) => ({
  ...p,
  icon: PARTS[i].icon,
}));

export function WriteYours() {
  const { bi, pick } = useT();
  const { part } = useDraftText();
  const [current, setCurrent] = useState(MINE[0]);
  return (
    <>
      <Card className="pp-own">
        <Choices
          label={bi('Parts of your project', 'আপনার Project-এর অংশ')}
          items={MINE}
          value={current}
          onPick={setCurrent}
          done={(p) => part(p) !== ''}
        />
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
          icon: 'words',
          className: 'part-rules',
          word: { en: 'Clear rule', bn: 'স্পষ্ট নিয়ম' },
          text: { en: 'Say exactly what you want.', bn: 'ঠিক কী চান, তা লিখুন।' },
        },
        {
          icon: 'report',
          className: 'part-format',
          word: { en: 'Good sample', bn: 'ভালো নমুনা' },
          text: { en: 'Take the format from an approved paper.', bn: 'অনুমোদিত কাগজ দেখে ছক বানান।' },
        },
        {
          icon: 'lock',
          className: 'part-info',
          word: { en: 'Private details', bn: 'ব্যক্তিগত তথ্য' },
          text: { en: 'Keep them out of the project.', bn: 'Project-এ দেবেন না।' },
        },
      ]}
    />
  );
}
