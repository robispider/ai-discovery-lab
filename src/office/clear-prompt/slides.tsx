import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot, type IconId } from '../art';
import { AiAnswer, Blanks, Choices, CopyPrompt, Quiz, Recall } from '../kit';
import { CharterExcerpt } from '../sources/CharterExcerpt';
import { CHARTER_CONTEXT, CHARTER_FORMAT } from '../sources/mopa-charter';
import {
  answerFor,
  GAP_QUESTIONS,
  GAPPY,
  VAGUE,
  MEETING,
  PART_INFO,
  PARTS,
  QUESTIONS,
  STARTERS,
  type Chosen,
  type PromptPart,
} from './content';
import './clear-prompt.css';

const NONE: Chosen = { role: false, context: false, task: false, format: false };

/** The AI's answer for a mix of parts, with what is still missing counted beside the title. */
function Answer({ on }: { on: Chosen }) {
  const { bi, pick, num } = useT();
  const answer = answerFor(on);
  const text = answer
    .flat()
    .map((piece) => pick(piece.text))
    .join(' ');
  const words = text.split(/\s+/).length;
  const blanks = text.split('[').length - 1;

  return (
    <AiAnswer
      aside={
        <span role="status">
          <b>
            {blanks === 0
              ? bi('No blanks', 'ফাঁকা নেই')
              : bi(`${blanks} ${blanks === 1 ? 'blank' : 'blanks'}`, `${num(blanks)}টি ফাঁকা`)}
          </b>
          {' · '}
          {bi(`${words} words`, `${num(words)} শব্দ`)}
        </span>
      }
    >
      {answer.map((paragraph, i) => (
        <p key={i}>
          {paragraph.map((piece, j) => (
            <span key={j}>
              {j > 0 && ' '}
              <span className={piece.from && `cp-mark cp-${piece.from}`}>
                <Blanks text={pick(piece.text)} />
              </span>
            </span>
          ))}
        </p>
      ))}
    </AiAnswer>
  );
}

function MeetingProblem() {
  const { bi, pick, num } = useT();
  const [found, setFound] = useState<number[]>([]);
  const last = found.at(-1);
  const all = found.length === GAP_QUESTIONS.length;
  let gap = 0;
  return (
    <>
      <Card title={bi('What you type', 'আপনি যা লেখেন')} className="cp-ask">
        <p className="office-prompt office-big">{pick(VAGUE)}</p>
        <div className="cp-robot">
          <Robot mood={last === undefined ? 'happy' : 'flat'} />
          <p className="office-say office-big office-pop" key={last} role="status">
            {last === undefined
              ? bi('Here is your email!', 'এই নিন ইমেইল!')
              : `${pick(GAP_QUESTIONS[last])} (${num(found.length)}/${num(GAP_QUESTIONS.length)})`}
          </p>
        </div>
      </Card>
      <div className="office-paper cp-gappy">
        {GAPPY.map((line) => (
          <p key={line.en}>
            {pick(line)
              .split(/(\[[^\]]+\])/)
              .map((piece) => {
                if (!piece.startsWith('[')) return piece;
                const n = gap++;
                return (
                  <button
                    key={piece}
                    type="button"
                    aria-pressed={found.includes(n)}
                    onClick={() => setFound([...found.filter((f) => f !== n), n])}
                  >
                    {piece.slice(1, -1)}
                  </button>
                );
              })}
          </p>
        ))}
        {all && (
          <p className="office-pop">
            <b>{bi('AI cannot know this. Tell it first!', 'এআই এসব জানে না। আগে বলে দিন!')}</b>
          </p>
        )}
      </div>
    </>
  );
}

export function Problem() {
  const { bi } = useT();
  const [meeting, setMeeting] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <>
      <PromptCases meeting={meeting} onPick={setMeeting} />
      {meeting ? (
        <MeetingProblem />
      ) : (
        <>
          <Card title={bi('A vague request', 'অস্পষ্ট অনুরোধ')}>
            <p className="office-prompt office-big">
              {bi(
                'Reply to a citizen who wants to request information.',
                'তথ্য চাইতে আগ্রহী একজন নাগরিককে উত্তর দাও।',
              )}
            </p>
            <CharterExcerpt />
            <button className="btn" type="button" aria-expanded={shown} onClick={() => setShown(!shown)}>
              {bi('Show sample reply', 'নমুনা উত্তর দেখুন')}
            </button>
          </Card>
          <AiAnswer>
            <div className="cp-prompt-scene">
              <Robot mood={shown ? 'happy' : 'flat'} />
              {shown && (
                <p className="office-say office-pop">
                  {bi(
                    'Complete the online form and pay the standard fee. You will receive an answer in two weeks.',
                    'অনলাইন ফরম পূরণ করে নির্ধারিত ফি দিন। দুই সপ্তাহের মধ্যে উত্তর পাবেন।',
                  )}
                </p>
              )}
            </div>
            {shown && (
              <p>
                {bi(
                  'Which form? Which fee? Where can you verify the deadline?',
                  'কোন ফরম? কত ফি? সময়সীমা কোথায় যাচাই করবেন?',
                )}
              </p>
            )}
          </AiAnswer>
        </>
      )}
    </>
  );
}

const CHARTER_STEPS: { part: PromptPart; icon: IconId; name: Bi; instruction: Bi }[] = [
  {
    part: 'task',
    icon: 'pen',
    name: { en: 'Purpose', bn: 'উদ্দেশ্য' },
    instruction: {
      en: 'Explain how to make an information request.',
      bn: 'কীভাবে তথ্য চাইতে হয়, তা বুঝিয়ে দাও।',
    },
  },
  {
    part: 'role',
    icon: 'person',
    name: { en: 'Audience', bn: 'পাঠক' },
    instruction: {
      en: 'Write in plain language for a first-time applicant.',
      bn: 'প্রথমবার আবেদন করছেন এমন নাগরিকের জন্য সহজ ভাষায় লেখো।',
    },
  },
  {
    part: 'context',
    icon: 'report',
    name: { en: 'Exact source', bn: 'নির্দিষ্ট উৎস' },
    instruction: CHARTER_CONTEXT,
  },
  {
    part: 'format',
    icon: 'table',
    name: { en: 'Reply format', bn: 'উত্তরের ধরন' },
    instruction: {
      en: 'Use a short table for the form, fee and time in working days.',
      bn: 'ফরম, ফি ও কার্যদিবসে সময়সীমা ছোট ছকে দাও।',
    },
  },
  {
    part: 'context',
    icon: 'check',
    name: { en: 'Missing evidence', bn: 'উৎসে তথ্য না থাকলে' },
    instruction: CHARTER_FORMAT,
  },
];

function PromptCases({ meeting, onPick }: { meeting: boolean; onPick: (meeting: boolean) => void }) {
  const { bi } = useT();
  return (
    <div className="office-choices cp-modes" role="group" aria-label={bi('Practice cases', 'অনুশীলনের বিষয়')}>
      <button type="button" aria-pressed={!meeting} onClick={() => onPick(false)}>
        {bi('Charter reply', 'চার্টার থেকে উত্তর')}
      </button>
      <button type="button" aria-pressed={meeting} onClick={() => onPick(true)}>
        {bi('Meeting email', 'সভার ইমেইল')}
      </button>
    </div>
  );
}

export function Builder() {
  const [meeting, setMeeting] = useState(false);
  return (
    <>
      <PromptCases meeting={meeting} onPick={setMeeting} />
      {meeting ? <MeetingBuilder /> : <CharterBuilder />}
    </>
  );
}

function CharterBuilder() {
  const { bi, pick, num } = useT();
  const [count, setCount] = useState(0);
  return (
    <>
      <div
        className="cp-pieces cp-charter-pieces"
        role="group"
        aria-label={bi('Charter prompt pieces', 'চার্টারের প্রম্পটের অংশ')}
      >
        {CHARTER_STEPS.map(({ part, icon, name }, i) => (
          <button
            key={name.en}
            type="button"
            className={'cp-' + part}
            aria-pressed={i < count}
            disabled={i > count}
            onClick={() => setCount(i < count ? i : i + 1)}
          >
            <Icon id={icon} />
            <b>{pick(name)}</b>
            <span>{i < count ? bi('Added', 'যোগ হয়েছে') : num(i + 1)}</span>
          </button>
        ))}
      </div>
      <Card title={bi('Prompt preview', 'প্রম্পটের পূর্বরূপ')}>
        <div className="office-prompt" aria-live="polite">
          {count === 0 && (
            <p>
              {bi(
                'Reply to a citizen who wants to request information.',
                'তথ্য চাইতে আগ্রহী একজন নাগরিককে উত্তর দাও।',
              )}
            </p>
          )}
          {CHARTER_STEPS.slice(0, count).map(({ part, name, instruction }) => (
            <p key={name.en}>
              <span className={'cp-mark cp-' + part}>{pick(instruction)}</span>
            </p>
          ))}
        </div>
      </Card>
    </>
  );
}

function MeetingBuilder() {
  const { bi, pick } = useT();
  const [on, setOn] = useState(NONE);
  return (
    <>
      <div className="cp-pieces" role="group" aria-label={bi('Parts of the prompt', 'প্রম্পটের অংশ')}>
        {PARTS.map((p) => (
          <button
            key={p}
            type="button"
            className={`cp-${p}`}
            aria-pressed={on[p]}
            onClick={() => setOn((now) => ({ ...now, [p]: !now[p] }))}
          >
            <Icon id={PART_INFO[p].icon} />
            <b>{pick(PART_INFO[p].name)}</b>
            <span>{pick(on[p] ? MEETING[p] : PART_INFO[p].asks)}</span>
          </button>
        ))}
      </div>
      <Answer on={on} />
    </>
  );
}

export function MissingPart() {
  const { pick } = useT();
  return (
    <Quiz
      questions={QUESTIONS}
      options={PARTS.map((p) => ({
        id: p,
        icon: PART_INFO[p].icon,
        name: PART_INFO[p].name,
        className: `cp-option cp-${p}`,
      }))}
      ask={{ en: 'Which piece is missing?', bn: 'কোন টুকরোটি নেই?' }}
      retry={{ en: 'That piece is already there. Look!', bn: 'ওই টুকরোটি আছে। দেখুন!' }}
      scene={({ answer, parts }, choice) => (
        <ul className="cp-strips">
          {PARTS.filter((p) => p !== answer || choice === answer).map((p) => {
            const shown = choice === answer || choice === p;
            return (
              <li key={p} className={shown ? `cp-${p} on` : undefined}>
                {shown && <b className="office-pop">{pick(PART_INFO[p].name)}</b>}
                {pick(parts[p])}
              </li>
            );
          })}
        </ul>
      )}
    />
  );
}

export function OwnPrompt() {
  const { bi, pick } = useT();
  const [starter, setStarter] = useState(STARTERS[0]);
  const [includeRole, setIncludeRole] = useState(false);
  // Only what the learner typed; untouched fields follow the example and the language.
  const [typed, setTyped] = useState<Partial<Record<PromptPart, string>>>({});
  const value = (p: PromptPart) => typed[p] ?? pick(starter.parts[p]);
  const parts = PARTS.filter((p) => p !== 'role' || includeRole);
  const prompt = parts
    .map((p) => value(p).trim())
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <Card className="cp-own-fields">
        <Choices
          look="tiles"
          label={bi('Examples', 'উদাহরণ')}
          items={STARTERS}
          value={starter}
          onPick={(s) => {
            setStarter(s);
            setTyped({});
          }}
        />
        <label className="office-confirm">
          <input type="checkbox" checked={includeRole} onChange={(e) => setIncludeRole(e.target.checked)} />
          {bi('Include an optional role', 'প্রয়োজনে ভূমিকা যোগ করুন')}
        </label>
        <div className="office-fields two">
          {parts.map((p) => (
            <label key={p} className={`cp-${p}`}>
              <b>{pick(PART_INFO[p].name)}</b>
              <textarea
                rows={2}
                value={value(p)}
                onChange={(e) => setTyped({ ...typed, [p]: e.target.value })}
              />
            </label>
          ))}
        </div>
      </Card>
      <div className="cp-own-output">
        {starter.id === 'charter' && <CharterExcerpt />}
        <CopyPrompt text={prompt} />
      </div>
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        ...PARTS.filter((p) => p !== 'role').map((p) => ({
          icon: PART_INFO[p].icon,
          word: PART_INFO[p].name,
          text: PART_INFO[p].asks,
          className: `cp-${p}`,
        })),
        {
          icon: 'check',
          word: { en: 'Missing facts', bn: 'উৎসে তথ্য নেই' },
          text: {
            en: 'Give the exact source and ask for a clear unknown when evidence is missing.',
            bn: 'সঠিক উৎস দিন এবং প্রমাণ না থাকলে স্পষ্ট করে তা বলতে বলুন।',
          },
        },
      ]}
    />
  );
}
