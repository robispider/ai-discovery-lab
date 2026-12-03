import { useState, type ReactNode } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Face, type Look } from '../art';
import { CopyPrompt, Recall } from '../kit';
import './minutes.css';

/* ---------- The meeting ---------- */
const PEOPLE: Record<'rahim' | 'nadia' | 'karim', { name: Bi; look: Look; color: string }> = {
  rahim: { name: { en: 'Rahim', bn: 'রহিম' }, look: 'short', color: 'var(--c1)' },
  nadia: { name: { en: 'Nadia', bn: 'নাদিয়া' }, look: 'long', color: 'var(--c4)' },
  karim: { name: { en: 'Karim', bn: 'করিম' }, look: 'glasses', color: 'var(--c3)' },
};
type PersonId = keyof typeof PEOPLE;

/** What each person said. Lines with `what` belong in the minutes. */
const TALK: { by: PersonId; text: Bi; what?: Bi; who?: PersonId; when?: Bi }[] = [
  { by: 'rahim', text: { en: 'Last year’s training was fun!', bn: 'গত বছরের প্রশিক্ষণ দারুণ ছিল!' } },
  {
    by: 'nadia',
    text: { en: 'Then let’s hold the next one on 12 March.', bn: 'তাহলে পরেরটা ১২ মার্চ করি।' },
    what: { en: 'Hold the training', bn: 'প্রশিক্ষণ হবে' },
    when: { en: '12 March', bn: '১২ মার্চ' },
  },
  {
    by: 'karim',
    text: { en: 'I can book the hall by Monday.', bn: 'আমি সোমবারের মধ্যে হল বুক করব।' },
    what: { en: 'Book the hall', bn: 'হল বুক করা' },
    who: 'karim',
    when: { en: 'Monday', bn: 'সোমবার' },
  },
  { by: 'rahim', text: { en: 'But the lunch was cold last time.', bn: 'কিন্তু গতবার খাবার ঠান্ডা ছিল।' } },
  {
    by: 'nadia',
    text: { en: 'Rahim, please invite everyone by 1 March.', bn: 'রহিম, ১ মার্চের মধ্যে সবাইকে জানাবেন।' },
    what: { en: 'Invite everyone', bn: 'সবাইকে আমন্ত্রণ' },
    who: 'rahim',
    when: { en: '1 March', bn: '১ মার্চ' },
  },
];

const MEMORY: { id: string; name: Bi }[] = [
  { id: 'a', name: { en: 'Rahim, by 1 March', bn: 'রহিম, ১ মার্চের মধ্যে' } },
  { id: 'b', name: { en: 'Nadia, by 12 March', bn: 'নাদিয়া, ১২ মার্চের মধ্যে' } },
  { id: 'c', name: { en: 'Karim, by Monday', bn: 'করিম, সোমবারের মধ্যে' } },
];

export function Meeting() {
  const { bi, pick, num } = useT();
  const [line, setLine] = useState(0);
  const [answer, setAnswer] = useState<string>();
  const over = line === TALK.length;
  const said = TALK[line];
  return (
    <Card className="mi-meeting">
      <div className="mi-people">
        {(Object.keys(PEOPLE) as PersonId[]).map((id) => (
          <div key={id} className={said?.by === id ? 'speaking' : undefined}>
            <p className="office-say" aria-live="polite">
              {said?.by === id ? pick(said.text) : ''}
            </p>
            <Face look={PEOPLE[id].look} color={PEOPLE[id].color} />
            <b>{pick(PEOPLE[id].name)}</b>
          </div>
        ))}
      </div>
      {over ? (
        <div className="mi-recall">
          <p className="office-big">{bi('Who books the hall, and by when?', 'হল কে বুক করবেন, কবের মধ্যে?')}</p>
          <div className="office-options" role="group" aria-label={bi('Answers', 'উত্তর')}>
            {MEMORY.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={answer === m.id}
                className={answer === m.id ? (m.id === 'c' ? 'right' : 'wrong') : undefined}
                onClick={() => setAnswer(m.id)}
              >
                {pick(m.name)}
              </button>
            ))}
          </div>
          <p role="status">
            {answer === 'c'
              ? bi(
                  'Yes! That was five sentences. A real meeting has hundreds.',
                  'ঠিক! এখানে ছিল পাঁচটি বাক্য। আসল সভায় থাকে শত শত।',
                )
              : answer
                ? bi('Not quite. It is easy to forget.', 'ঠিক হয়নি। ভুলে যাওয়া খুব সহজ।')
                : ''}
          </p>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setLine(0);
              setAnswer(undefined);
            }}
          >
            {bi('Hear it again', 'আবার শুনুন')}
          </button>
        </div>
      ) : (
        <button type="button" className="btn mi-next" onClick={() => setLine(line + 1)}>
          {line === TALK.length - 1
            ? bi('End the meeting', 'সভা শেষ করুন')
            : bi(`Next person speaks (${line + 1} of 5)`, `পরের জন বলবেন (৫-এর মধ্যে ${num(line + 1)})`)}
        </button>
      )}
    </Card>
  );
}

/* ---------- From talk to minutes ---------- */
export function MakeMinutes() {
  const { bi, pick } = useT();
  const [made, setMade] = useState(false);
  const [source, setSource] = useState<number>();
  return (
    <>
      <Card title={bi('What people said', 'সবাই যা বললেন')}>
        <ul className="mi-talk">
          {TALK.map((t, i) => (
            <li
              key={t.text.en}
              className={
                made
                  ? source === i
                    ? 'source'
                    : t.what && source === undefined
                      ? undefined
                      : 'dim'
                  : undefined
              }
            >
              <Face look={PEOPLE[t.by].look} color={PEOPLE[t.by].color} />
              <span className="office-say">{pick(t.text)}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card title={bi('The minutes', 'কার্যবিবরণী')}>
        {made ? (
          <div className="mi-minutes office-pop">
            <div className="mi-row head">
              <b>{bi('What', 'কী')}</b>
              <b>{bi('Who', 'কে')}</b>
              <b>{bi('By when', 'কবে')}</b>
            </div>
            {TALK.map(
              (t, i) =>
                t.what && (
                  <button
                    key={t.what.en}
                    type="button"
                    className="mi-row"
                    aria-pressed={source === i}
                    onClick={() => setSource(source === i ? undefined : i)}
                  >
                    <span>{pick(t.what)}</span>
                    <span>{t.who ? pick(PEOPLE[t.who].name) : bi('All', 'সবাই')}</span>
                    <span>{pick(t.when!)}</span>
                  </button>
                ),
            )}
            <p>
              {source === undefined
                ? bi('Tap a row to see where it came from.', 'কোনটি কোথা থেকে এল, দেখতে সারিতে চাপ দিন।')
                : bi('It came from this sentence.', 'এটি এসেছে এই বাক্য থেকে।')}
            </p>
          </div>
        ) : (
          <>
            <p className="office-prompt">
              {bi('Make a table: what, who, by when.', 'একটি টেবিল বানাও: কী, কে, কবে।')}
            </p>
            <button type="button" className="btn" onClick={() => setMade(true)}>
              {bi('Send to the AI', 'এআইকে পাঠান')}
            </button>
          </>
        )}
      </Card>
    </>
  );
}

/* ---------- Find the AI's mistakes ---------- */
const NOTES: Bi[] = [
  { en: 'Meeting: 5 June', bn: 'সভা: ৫ জুন' },
  { en: '8 people came', bn: '৮ জন এসেছেন' },
  { en: 'Budget: 20,000', bn: 'বাজেট: ২০,০০০' },
  { en: 'Karim buys chairs', bn: 'করিম চেয়ার কিনবেন' },
];

/** Plain text, or a detail to check. A detail with `fix` is wrong; an empty fix means it was made up. */
const REPORT: { text: Bi; check?: boolean; fix?: Bi }[][] = [
  [
    { text: { en: 'The team met on ', bn: 'দলটি সভা করেছে ' } },
    { text: { en: '5 June', bn: '৫ জুন' }, check: true },
    { text: { en: '.', bn: '।' } },
  ],
  [
    { text: { en: '18 people', bn: '১৮ জন' }, check: true, fix: { en: '8 people', bn: '৮ জন' } },
    { text: { en: ' came.', bn: ' এসেছেন।' } },
  ],
  [
    { text: { en: 'The budget is ', bn: 'বাজেট ' } },
    { text: { en: '20,000', bn: '২০,০০০' }, check: true },
    { text: { en: '.', bn: '।' } },
  ],
  [
    { text: { en: 'Nadia', bn: 'নাদিয়া' }, check: true, fix: { en: 'Karim', bn: 'করিম' } },
    { text: { en: ' will buy chairs.', bn: ' চেয়ার কিনবেন।' } },
  ],
  [
    {
      text: { en: 'Everyone liked the plan.', bn: 'পরিকল্পনাটি সবার পছন্দ হয়েছে।' },
      check: true,
      fix: { en: '', bn: '' },
    },
  ],
];
const MISTAKES = REPORT.flat().filter((p) => p.fix).length;

export function FindMistakes() {
  const { bi, pick, num } = useT();
  const [tapped, setTapped] = useState<string[]>([]);
  const found = REPORT.flat().filter((p) => p.fix && tapped.includes(p.text.en)).length;
  return (
    <Card className="mi-find">
      <div className="office-split">
        <div className="mi-notes">
          <h3>{bi('Your notes', 'আপনার নোট')}</h3>
          {NOTES.map((n) => (
            <p key={n.en}>{pick(n)}</p>
          ))}
        </div>
        <div className="office-paper">
          <h3>{bi('What the AI wrote', 'এআই যা লিখেছে')}</h3>
          {REPORT.map((line, i) => (
            <p key={i}>
              {line.map((p) =>
                p.check ? (
                  <span key={p.text.en}>
                    <button
                      type="button"
                      className={tapped.includes(p.text.en) ? (p.fix ? 'wrong' : 'right') : undefined}
                      aria-pressed={tapped.includes(p.text.en)}
                      onClick={() => setTapped([...tapped, p.text.en])}
                    >
                      {pick(p.text)}
                    </button>
                    {tapped.includes(p.text.en) && (
                      <b className="office-pop">
                        {' '}
                        {p.fix ? pick(p.fix) || bi('Not in your notes', 'নোটে নেই') : '✓'}
                      </b>
                    )}
                  </span>
                ) : (
                  <span key={p.text.en}>{pick(p.text)}</span>
                ),
              )}
            </p>
          ))}
        </div>
      </div>
      <p role="status" className="mi-score">
        {Array.from({ length: MISTAKES }, (_, i) => (
          <i key={i} className={i < found ? 'on' : undefined} />
        ))}
        {found === MISTAKES
          ? bi(
              'All three found. The AI sounded sure every time.',
              'তিনটিই পেয়েছেন। এআই প্রতিবারই নিশ্চিত শুনিয়েছে।',
            )
          : bi(
              `${found} of ${MISTAKES} mistakes found`,
              `${num(MISTAKES)}টির মধ্যে ${num(found)}টি ভুল পেয়েছেন`,
            )}
      </p>
    </Card>
  );
}

/* ---------- Your own notes ---------- */
const line = (y: number, w = 40, x = 10) => <path key={`${x}-${y}`} d={`M${x} ${y}h${w}`} />;

/** Each result as a small drawing, so people choose by its shape. */
const SHAPES: { id: string; name: Bi; ask: Bi; art: ReactNode }[] = [
  {
    id: 'minutes',
    name: { en: 'Minutes', bn: 'কার্যবিবরণী' },
    ask: {
      en: 'Turn these notes into meeting minutes. List the decisions, then a table: what, who, by when.',
      bn: 'এই নোট থেকে সভার কার্যবিবরণী বানাও। আগে সিদ্ধান্ত, তারপর টেবিল: কী, কে, কবে।',
    },
    art: (
      <>
        {line(14)}
        {line(22, 28)}
        <path d="M10 32h40v28H10zM10 41h40M10 50h40M26 32v28M40 32v28" />
      </>
    ),
  },
  {
    id: 'report',
    name: { en: 'One-page report', bn: 'এক পাতার প্রতিবেদন' },
    ask: {
      en: 'Turn these notes into a one-page report with three headings: What happened, Why it matters, Next steps.',
      bn: 'এই নোট থেকে এক পাতার প্রতিবেদন বানাও। তিনটি শিরোনাম দাও: কী হয়েছে, কেন জরুরি, পরের কাজ।',
    },
    art: [12, 31, 50].map((y) => (
      <g key={y}>
        <path d={`M10 ${y}h18`} strokeWidth="5" />
        {line(y + 7)}
      </g>
    )),
  },
  {
    id: 'points',
    name: { en: 'Three points', bn: 'তিনটি পয়েন্ট' },
    ask: {
      en: 'Summarise these notes in three short points for a busy director.',
      bn: 'ব্যস্ত পরিচালকের জন্য এই নোটের সারকথা তিনটি ছোট পয়েন্টে লেখো।',
    },
    art: [18, 35, 52].map((y) => (
      <g key={y}>
        <path d={`M12 ${y}h.1`} strokeWidth="7" />
        {line(y, 28, 22)}
      </g>
    )),
  },
  {
    id: 'slides',
    name: { en: 'Slides', bn: 'স্লাইড' },
    ask: {
      en: 'Turn these notes into five slides. Give each slide a title and one idea for a picture.',
      bn: 'এই নোট থেকে পাঁচটি স্লাইড বানাও। প্রতি স্লাইডে শিরোনাম ও একটি ছবির ধারণা দাও।',
    },
    art: (
      <>
        <path d="M10 10h40v22H10zM10 39h40v22H10z" />
        {line(17, 16, 15)}
        {line(46, 16, 15)}
        <path d="m33 27 5-6 6 6zM33 56l5-6 6 6z" fill="currentColor" />
      </>
    ),
  },
];

const SAMPLE: Bi = {
  en: 'Meeting Monday. New form is too long. People leave half of it empty. Cut it to one page. Nadia makes a draft by Thursday.',
  bn: 'সোমবার সভা। নতুন ফরম বেশি লম্বা। অনেকে অর্ধেক ফাঁকা রাখেন। এক পাতায় আনতে হবে। নাদিয়া বৃহস্পতিবারের মধ্যে খসড়া করবেন।',
};

export function ReportMaker() {
  const { bi, pick } = useT();
  const [shape, setShape] = useState(SHAPES[0]);
  const [typed, setTyped] = useState<string | null>(null);
  const notes = typed ?? pick(SAMPLE);
  const guard = bi(
    'Use only what is in the notes. If something is unclear, ask me.',
    'শুধু নোটে যা আছে তা ব্যবহার করো। কিছু অস্পষ্ট হলে আমাকে জিজ্ঞেস করো।',
  );
  return (
    <>
      <Card>
        <div className="mi-shapes" role="group" aria-label={bi('What to make', 'কী বানাবেন')}>
          {SHAPES.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === shape.id} onClick={() => setShape(s)}>
              <svg
                viewBox="0 0 60 70"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M3 3h54v64H3z" fill="var(--card)" />
                {s.art}
              </svg>
              {pick(s.name)}
            </button>
          ))}
        </div>
        <div className="office-fields">
          <label>
            <b>{bi('Your notes', 'আপনার নোট')}</b>
            <textarea rows={4} value={notes} onChange={(e) => setTyped(e.target.value)} />
          </label>
        </div>
      </Card>
      <CopyPrompt text={notes.trim() && `${pick(shape.ask)} ${guard}\n\n${notes.trim()}`} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'paste',
          word: { en: 'Paste', bn: 'পেস্ট' },
          text: {
            en: 'Give the AI your own notes, without private details.',
            bn: 'ব্যক্তিগত তথ্য বাদ দিয়ে নিজের নোট দিন।',
          },
        },
        {
          icon: 'table',
          word: { en: 'Shape', bn: 'আকার' },
          text: {
            en: 'Ask for a table, a report or three points.',
            bn: 'টেবিল, প্রতিবেদন বা তিনটি পয়েন্ট চান।',
          },
        },
        {
          icon: 'check',
          word: { en: 'Compare', bn: 'মেলান' },
          text: {
            en: 'Match every name, number and date with your notes.',
            bn: 'প্রতিটি নাম, সংখ্যা ও তারিখ নোটের সঙ্গে মেলান।',
          },
        },
      ]}
    />
  );
}
