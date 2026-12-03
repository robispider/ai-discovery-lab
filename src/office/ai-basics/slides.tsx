import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot, type IconId } from '../art';
import { Blanks, Choices, CopyPrompt, Recall } from '../kit';
import './ai-basics.css';

/* ---------- 1. Hand your notes to the AI ---------- */

/** Each note, the words it adds to the notice, and the gap the AI leaves without it. */
const NOTES: { id: 'what' | 'when' | 'why' | 'sorry'; note: Bi; words: Bi; gap: Bi }[] = [
  {
    id: 'what',
    note: { en: 'online service closed', bn: 'অনলাইন সেবা বন্ধ' },
    words: { en: 'Our online service will be closed', bn: 'আমাদের অনলাইন সেবা বন্ধ থাকবে' },
    gap: { en: '[what?]', bn: '[কী?]' },
  },
  {
    id: 'when',
    note: { en: 'Sunday, 10 am to 2 pm', bn: 'রবিবার, সকাল ১০টা – দুপুর ২টা' },
    words: { en: 'on Sunday from 10 am to 2 pm', bn: 'রবিবার সকাল ১০টা থেকে দুপুর ২টা পর্যন্ত' },
    gap: { en: '[when?]', bn: '[কখন?]' },
  },
  {
    id: 'why',
    note: { en: 'server repair', bn: 'সার্ভার মেরামত' },
    words: { en: 'for server repairs', bn: 'সার্ভার মেরামতের জন্য' },
    gap: { en: '[why?]', bn: '[কেন?]' },
  },
  {
    id: 'sorry',
    note: { en: 'say sorry', bn: 'দুঃখ প্রকাশ' },
    words: { en: 'We are sorry for the trouble.', bn: 'সাময়িক অসুবিধার জন্য আমরা দুঃখিত।' },
    gap: { en: '', bn: '' },
  },
];

export function RoughNotes() {
  const { bi, pick, lang } = useT();
  const [given, setGiven] = useState<string[]>([]);
  const all = given.length === NOTES.length;
  const toggle = (id: string) =>
    setGiven(given.includes(id) ? given.filter((x) => x !== id) : [...given, id]);
  const [what, when, why, sorry] = NOTES.map(({ id, words, gap }) => {
    const on = given.includes(id);
    return (
      <span key={id} className={on ? 'ab-fact office-pop' : undefined}>
        <Blanks text={pick(on ? words : gap)} />
      </span>
    );
  });
  return (
    <>
      <Card title={bi('Your notes', 'আপনার নোট')} className="ab-give">
        <div className="ab-notes">
          {NOTES.map(({ id, note }) => (
            <button key={id} type="button" aria-pressed={given.includes(id)} onClick={() => toggle(id)}>
              {pick(note)}
            </button>
          ))}
        </div>
        <Robot mood={all ? 'happy' : 'flat'} />
      </Card>
      <div className="office-paper ab-notice">
        <h3>{bi('Notice', 'নোটিশ')}</h3>
        <p>{bi('Dear customers,', 'প্রিয় গ্রাহক,')}</p>
        <p>
          {lang === 'bn' ? (
            <>
              {why} {when} {what}।
            </>
          ) : (
            <>
              {what} {when} {why}.
            </>
          )}
        </p>
        <p>{sorry}</p>
        <p>{bi('Thank you for your patience.', 'ধৈর্য ধরার জন্য ধন্যবাদ।')}</p>
        <p role="status">
          {all && (
            <b className="office-pop">
              {bi('You gave the facts. AI wrote the sentences.', 'তথ্য দিলেন আপনি। বাক্য লিখল এআই।')}
            </b>
          )}
        </p>
      </div>
    </>
  );
}

/* ---------- 2. How AI guesses: a wheel of likely words ---------- */
interface Sentence {
  id: string;
  name: Bi;
  before: Bi;
  after: Bi;
  /** A likely word takes a bigger slice. */
  words: { text: Bi; share: number }[];
  lesson: Bi;
}

const YEARS = [2010, 2015, 2008, 2012, 2018, 2005, 2011, 2016];
const bangla = (n: number) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const SENTENCES: Sentence[] = [
  {
    id: 'known',
    name: { en: 'A well-known fact', bn: 'পরিচিত তথ্য' },
    before: { en: 'Dhaka is the capital of', bn: 'ঢাকা হলো' },
    after: { en: '.', bn: ' রাজধানী।' },
    words: [
      { text: { en: 'Bangladesh', bn: 'বাংলাদেশের' }, share: 97 },
      { text: { en: '', bn: '' }, share: 3 },
    ],
    lesson: {
      en: 'One word fills the wheel. AI has seen this sentence many times.',
      bn: 'চাকাজুড়ে একটিই শব্দ। এআই এই বাক্য বহুবার দেখেছে।',
    },
  },
  {
    id: 'private',
    name: { en: 'Only you know this', bn: 'শুধু আপনি জানেন' },
    before: { en: 'Our office opened in', bn: 'আমাদের অফিস চালু হয়' },
    after: { en: '.', bn: ' সালে।' },
    words: YEARS.map((y) => ({ text: { en: String(y), bn: bangla(y) }, share: 100 / YEARS.length })),
    lesson: {
      en: 'AI does not know your office. It guesses a year, and sounds just as sure.',
      bn: 'এআই আপনার অফিস চেনে না। সে সাল অনুমান করে, তবু সমান নিশ্চিত শোনায়।',
    },
  },
];

const SLICES = ['var(--accent-soft)', 'var(--congested)', 'var(--warn-soft)', 'var(--water)'];

/** A point on a circle; `share` is how far round the wheel it is, from 0 to 100. */
const at = (share: number, r: number) => {
  const angle = (share / 100) * 2 * Math.PI;
  return `${(Math.sin(angle) * r).toFixed(2)} ${(-Math.cos(angle) * r).toFixed(2)}`;
};

/** The word the wheel stops at. Steps of three visit every year before one comes back. */
const landing = (sentence: Sentence, spin: number) =>
  sentence.id === 'known' ? 0 : (spin * 3) % YEARS.length;

function Wheel({ sentence, spins }: { sentence: Sentence; spins: number }) {
  const { pick } = useT();
  const starts = sentence.words.map((_, i) =>
    sentence.words.slice(0, i).reduce((sum, w) => sum + w.share, 0),
  );
  const middle = (i: number) => starts[i] + sentence.words[i].share / 2;
  const turn = spins === 0 ? 0 : spins * 1080 - middle(landing(sentence, spins)) * 3.6;
  return (
    <svg className="ab-wheel" viewBox="-108 -120 216 228" aria-hidden="true">
      <g style={{ transform: `rotate(${turn}deg)` }}>
        {sentence.words.map((w, i) => (
          <g key={i}>
            <path
              d={`M0 0L${at(starts[i], 100)}A100 100 0 ${w.share > 50 ? 1 : 0} 1 ${at(starts[i] + w.share, 100)}z`}
              fill={SLICES[i % SLICES.length]}
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            <text
              transform={`rotate(${middle(i) * 3.6}) translate(0 ${w.share > 50 ? -48 : -74})`}
              textAnchor="middle"
              fontSize={w.share > 50 ? 25 : 17}
            >
              {pick(w.text)}
            </text>
          </g>
        ))}
      </g>
      <circle r="9" fill="var(--ink)" />
      <path d="M0-92l-11-25h22z" fill="var(--warn)" stroke="var(--card)" strokeWidth="2" />
    </svg>
  );
}

export function NextWord() {
  const { bi, pick } = useT();
  const [sentence, setSentence] = useState(SENTENCES[0]);
  const [spins, setSpins] = useState(0);
  const answer = (spin: number) => pick(sentence.words[landing(sentence, spin)].text);
  return (
    <>
      <Card className="ab-guess">
        <Choices
          label={bi('Sentences', 'বাক্য')}
          items={SENTENCES}
          value={sentence}
          onPick={(s) => {
            setSentence(s);
            setSpins(0);
          }}
        />
        <p className="office-say office-big">
          {pick(sentence.before)}{' '}
          {spins === 0 ? <mark>&nbsp;?&nbsp;</mark> : <mark key={spins}>{answer(spins)}</mark>}
          {pick(sentence.after)}
        </p>
        <button type="button" className="btn" onClick={() => setSpins(spins + 1)}>
          {spins === 0 ? bi('Ask the AI', 'এআইকে জিজ্ঞেস করুন') : bi('Ask again', 'আবার জিজ্ঞেস করুন')}
        </button>
        <div role="status">
          {spins > 0 && (
            <>
              <ol className="ab-asked" aria-label={bi('Answers so far', 'এ পর্যন্ত উত্তর')}>
                {Array.from({ length: Math.min(spins, 4) }, (_, i) => Math.max(spins - 4, 0) + i + 1).map(
                  (n) => (
                    <li key={n}>{answer(n)}</li>
                  ),
                )}
              </ol>
              <p className="ab-lesson">{pick(sentence.lesson)}</p>
            </>
          )}
        </div>
      </Card>
      <Card title={bi('What AI might say next', 'এআই এরপর যা বলতে পারে')} className="ab-spin">
        <Wheel key={sentence.id} sentence={sentence} spins={spins} />
      </Card>
    </>
  );
}

/* ---------- 3. Who should do it? ---------- */
const TASKS: { id: string; icon: IconId; task: Bi; ai: boolean; why: Bi }[] = [
  {
    id: 'thanks',
    icon: 'smile',
    task: { en: 'Draft a thank-you email', bn: 'ধন্যবাদ ইমেইলের খসড়া' },
    ai: true,
    why: { en: 'You can check it in a minute.', bn: 'এক মিনিটেই দেখে নিতে পারবেন।' },
  },
  {
    id: 'hire',
    icon: 'person',
    task: { en: 'Decide who gets the job', bn: 'কে চাকরি পাবে ঠিক করা' },
    ai: false,
    why: { en: 'People must decide about people.', bn: 'মানুষের সিদ্ধান্ত মানুষকেই নিতে হবে।' },
  },
  {
    id: 'ideas',
    icon: 'idea',
    task: { en: 'Suggest ten event names', bn: 'অনুষ্ঠানের দশটি নাম প্রস্তাব' },
    ai: true,
    why: { en: 'It is quick, and you choose.', bn: 'দ্রুত হয়, আর বাছাই করেন আপনি।' },
  },
  {
    id: 'figures',
    icon: 'table',
    task: { en: 'Say how much we sold last year', bn: 'গত বছর কত বিক্রি হয়েছে বলা' },
    ai: false,
    why: { en: 'AI does not know your figures.', bn: 'এআই আপনার হিসাব জানে না।' },
  },
  {
    id: 'summary',
    icon: 'short',
    task: { en: 'Shorten your long email', bn: 'আপনার লম্বা ইমেইল ছোট করা' },
    ai: true,
    why: { en: 'You know what it should say.', bn: 'কী থাকা উচিত তা আপনি জানেন।' },
  },
  {
    id: 'law',
    icon: 'report',
    task: { en: 'Quote a section of a law', bn: 'আইনের ধারা উদ্ধৃত করা' },
    ai: false,
    why: { en: 'AI can invent section numbers.', bn: 'এআই ধারার নম্বর বানিয়ে দিতে পারে।' },
  },
];

export function SortTasks() {
  const { bi, pick, num } = useT();
  const [sorted, setSorted] = useState(0);
  const [answer, setAnswer] = useState<{ right: boolean; why: Bi }>();
  const now = TASKS.at(sorted);
  const tray = (ai: boolean) => (
    <button
      type="button"
      className="ab-tray"
      disabled={!now}
      onClick={() => {
        if (!now) return;
        const right = now.ai === ai;
        setAnswer({ right, why: now.why });
        if (right) setSorted(sorted + 1);
      }}
    >
      {ai ? <Robot /> : <Icon id="person" />}
      <b>{ai ? bi('AI drafts it', 'এআই খসড়া করবে') : bi('I do it myself', 'আমি নিজে করব')}</b>
      <span className="ab-done">
        {TASKS.slice(0, sorted)
          .filter((t) => t.ai === ai)
          .map((t) => (
            <span key={t.id} className="office-pop">
              <Icon id={t.icon} />
            </span>
          ))}
      </span>
    </button>
  );
  return (
    <div className="ab-sort">
      {tray(true)}
      <div className="ab-now">
        {now ? (
          <div key={now.id} className="ab-task office-pop">
            <small>
              {num(sorted + 1)} / {num(TASKS.length)}
            </small>
            <Icon id={now.icon} />
            <p className="office-big">{pick(now.task)}</p>
          </div>
        ) : (
          <div className="ab-task office-pop">
            <Icon id="check" />
            <p className="office-big">{bi('All sorted!', 'সব ভাগ হয়েছে!')}</p>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setSorted(0);
                setAnswer(undefined);
              }}
            >
              {bi('Start again', 'আবার শুরু')}
            </button>
          </div>
        )}
        <p role="status" className={answer && (answer.right ? 'right' : 'wrong')}>
          {answer ? (
            <>
              <b>{answer.right ? bi('Yes.', 'ঠিক।') : bi('Careful.', 'সাবধান।')}</b> {pick(answer.why)}
            </>
          ) : (
            bi('Tap the left or the right.', 'বাঁয়ে বা ডানে চাপ দিন।')
          )}
        </p>
      </div>
      {tray(false)}
    </div>
  );
}

/* ---------- 4. Your own notes ---------- */
const FIELDS: Bi[] = [
  { en: 'What?', bn: 'কী?' },
  { en: 'When?', bn: 'কখন?' },
  { en: 'What else?', bn: 'আর কী?' },
];

const KINDS: { id: string; icon: IconId; name: Bi; ask: Bi; notes: Bi[] }[] = [
  {
    id: 'notice',
    icon: 'notice',
    name: { en: 'Notice', bn: 'নোটিশ' },
    ask: {
      en: 'Turn these notes into a short formal notice.',
      bn: 'এই নোটগুলো দিয়ে একটি ছোট আনুষ্ঠানিক নোটিশ লেখো।',
    },
    notes: [
      { en: 'lift closed', bn: 'লিফট বন্ধ' },
      { en: 'Thursday, all day', bn: 'বৃহস্পতিবার সারা দিন' },
      { en: 'use the stairs', bn: 'সিঁড়ি ব্যবহার করুন' },
    ],
  },
  {
    id: 'invite',
    icon: 'invite',
    name: { en: 'Invitation', bn: 'আমন্ত্রণ' },
    ask: {
      en: 'Turn these notes into a friendly invitation.',
      bn: 'এই নোটগুলো দিয়ে একটি আন্তরিক আমন্ত্রণপত্র লেখো।',
    },
    notes: [
      { en: 'farewell lunch', bn: 'বিদায়ী মধ্যাহ্নভোজ' },
      { en: 'Wednesday, 1 pm', bn: 'বুধবার দুপুর ১টা' },
      { en: 'meeting room 2', bn: 'সভাকক্ষ ২' },
    ],
  },
  {
    id: 'thanks',
    icon: 'smile',
    name: { en: 'Thank you', bn: 'ধন্যবাদ' },
    ask: {
      en: 'Turn these notes into a short thank-you email.',
      bn: 'এই নোটগুলো দিয়ে একটি ছোট ধন্যবাদ ইমেইল লেখো।',
    },
    notes: [
      { en: 'finished the stock count', bn: 'মজুত গণনা শেষ' },
      { en: 'Monday evening', bn: 'সোমবার সন্ধ্যা' },
      { en: 'the team stayed late', bn: 'দল দেরি পর্যন্ত ছিল' },
    ],
  },
];

export function YourNotes() {
  const { bi, pick } = useT();
  const [kind, setKind] = useState(KINDS[0]);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const value = (i: number) => typed[kind.id + i] ?? pick(kind.notes[i]);
  const notes = FIELDS.map((_, i) => value(i).trim())
    .filter(Boolean)
    .join('\n');
  return (
    <>
      <Card>
        <Choices
          look="tiles"
          label={bi('What to write', 'কী লিখবেন')}
          items={KINDS}
          value={kind}
          onPick={setKind}
        />
        <div className="office-fields ab-stickies">
          {FIELDS.map((field, i) => (
            <label key={field.en}>
              <b>{pick(field)}</b>
              <textarea
                rows={4}
                value={value(i)}
                onChange={(e) => setTyped({ ...typed, [kind.id + i]: e.target.value })}
              />
            </label>
          ))}
        </div>
      </Card>
      <CopyPrompt
        text={
          notes && `${pick(kind.ask)} ${bi('Use only these facts:', 'শুধু এই তথ্যগুলো ব্যবহার করো:')}\n${notes}`
        }
      />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'dice',
          word: { en: 'Guess', bn: 'অনুমান' },
          text: { en: 'AI picks likely words. It can be wrong.', bn: 'এআই সম্ভাব্য শব্দ বাছে। ভুলও হতে পারে।' },
        },
        {
          icon: 'list',
          word: { en: 'Facts', bn: 'তথ্য' },
          text: {
            en: 'You give them. AI does not know your office.',
            bn: 'আপনি দিন। এআই আপনার অফিস চেনে না।',
          },
        },
        {
          icon: 'check',
          word: { en: 'Check', bn: 'যাচাই' },
          text: { en: 'Read every name, date and number.', bn: 'প্রতিটি নাম, তারিখ ও সংখ্যা পড়ে দেখুন।' },
        },
      ]}
    />
  );
}
