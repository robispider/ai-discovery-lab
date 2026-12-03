import { useState } from 'react';
import { useT } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot } from '../art';
import { AiAnswer, Blanks, Choices, CopyPrompt, Quiz, Recall } from '../kit';
import {
  answerFor,
  GAP_QUESTIONS,
  GAPPY,
  MEETING,
  PART_INFO,
  PARTS,
  QUESTIONS,
  STARTERS,
  VAGUE,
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

export function Problem() {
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

export function Builder() {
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
      <Card>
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
                rows={3}
                value={value(p)}
                onChange={(e) => setTyped({ ...typed, [p]: e.target.value })}
              />
            </label>
          ))}
        </div>
      </Card>
      <CopyPrompt text={prompt} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={PARTS.map((p) => ({
        icon: PART_INFO[p].icon,
        word: PART_INFO[p].name,
        text: PART_INFO[p].asks,
        className: `cp-${p}`,
      }))}
    />
  );
}
