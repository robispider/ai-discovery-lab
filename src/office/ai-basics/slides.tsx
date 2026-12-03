import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot, type IconId } from '../art';
import { useGuide } from '../guideContext';
import { Blanks, Choices, CopyPrompt, Recall } from '../kit';
import './ai-basics.css';

/** Clickable badge that opens a term's interactive demo in the right-hand guide panel. */
function TermChip({ id, label }: { id: string; label: Bi }) {
  const { bi, pick } = useT();
  const { activeTerm, openTerm } = useGuide();
  const on = activeTerm === id;
  return (
    <button
      type="button"
      className="ab-term-chip"
      aria-pressed={on}
      title={bi('Open interactive explanation', 'হাতে-কলমে ব্যাখ্যা দেখুন')}
      onClick={() => openTerm(id)}
    >
      {pick(label)}
    </button>
  );
}

/* ---------- 1. Hand your notes to the AI ---------- */

/** Each note, the words it adds to the notice, and the gap the AI leaves without it. */
const NOTES: { id: 'what' | 'when' | 'why' | 'sorry'; note: Bi; words: Bi; gap: Bi; optional?: boolean }[] = [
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
    gap: { en: '[polite note?]', bn: '[দুঃখ প্রকাশ?]' },
    optional: true,
  },
];

export function RoughNotes() {
  const { bi, pick, num, lang } = useT();
  const [given, setGiven] = useState<string[]>([]);
  const all = given.length === NOTES.length;
  const remaining = NOTES.length - given.length;
  const toggle = (id: string) =>
    setGiven(given.includes(id) ? given.filter((x) => x !== id) : [...given, id]);

  const [what, when, why, sorry] = NOTES.map(({ id, words, gap, optional }) => {
    const on = given.includes(id);
    if (!on && optional) {
      return (
        <span key={id} className="ab-opt-gap">
          {pick(gap)}
        </span>
      );
    }
    return (
      <span key={id} className={on ? 'ab-fact office-pop' : undefined}>
        <Blanks text={pick(on ? words : gap)} />
      </span>
    );
  });

  return (
    <>
      <Card
        title={bi('Your notes', 'আপনার নোট')}
        aside={
          <span className="ab-aside-row">
            <span className="ab-count mono">
              {num(given.length)} / {num(NOTES.length)}
            </span>
            {given.length > 0 && (
              <button type="button" className="ab-reset-link" onClick={() => setGiven([])}>
                {bi('Reset', 'রিসেট')}
              </button>
            )}
          </span>
        }
        className="ab-give"
      >
        <div className="ab-notes">
          {NOTES.map(({ id, note }) => {
            const on = given.includes(id);
            return (
              <button key={id} type="button" aria-pressed={on} onClick={() => toggle(id)}>
                <span>{pick(note)}</span>
                <small className="ab-note-tag">
                  {on ? bi('✓ Given', '✓ দেওয়া হয়েছে') : bi('+ Give to AI', '+ এআইকে দিন')}
                </small>
              </button>
            );
          })}
        </div>

        <div className="ab-flow">
          <Robot mood={all ? 'happy' : 'flat'} />
          <div className="ab-flow-map" aria-label={bi('How AI turns notes into a notice', 'নোট থেকে নোটিশ তৈরি')}>
            <TermChip id="context" label={{ en: 'Context', bn: 'প্রেক্ষাপট' }} />
            <span aria-hidden="true">→</span>
            <TermChip id="model" label={{ en: 'Model', bn: 'মডেল' }} />
            <span aria-hidden="true">→</span>
            <TermChip id="output" label={{ en: 'Output', bn: 'আউটপুট' }} />
          </div>
        </div>
      </Card>

      <div className="office-paper ab-notice">
        <div className="ab-paper-head">
          <h3>{bi('Notice', 'নোটিশ')}</h3>
          <TermChip id="output" label={{ en: 'Output', bn: 'আউটপুট' }} />
        </div>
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
        <p role="status" className={`ab-status ${all ? 'done' : ''}`}>
          {all ? (
            <b className="office-pop">
              {bi('You gave the facts. AI wrote the sentences.', 'তথ্য দিলেন আপনি। বাক্য লিখল এআই।')}
            </b>
          ) : given.length === 0 ? (
            <span className="muted">
              {bi(
                'Without your notes, AI leaves gaps. Tap any note on the left.',
                'আপনার নোট ছাড়া এআই ফাঁকা রাখে। বাঁয়ের যেকোনো নোটে চাপ দিন।',
              )}
            </span>
          ) : (
            <span className="muted">
              {bi(
                `${remaining} more ${remaining === 1 ? 'note' : 'notes'} to give (tap again to take one back).`,
                `আরও ${num(remaining)}টি নোট দিন (ফিরিয়ে নিতে আবার চাপুন)।`,
              )}
            </span>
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
  legend: Bi;
  termId: 'model' | 'context';
  termLabel: Bi;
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
      { text: { en: '…', bn: '…' }, share: 3 },
    ],
    lesson: {
      en: 'One word fills 97% of the wheel. AI has seen this sentence many times.',
      bn: 'চাকার ৯৭% জুড়ে একটিই শব্দ। এআই এই বাক্য বহুবার দেখেছে।',
    },
    legend: {
      en: 'Bigger slice = more likely (97% Bangladesh · 3% other)',
      bn: 'বড় ভাগ = বেশি সম্ভাব্য (৯৭% বাংলাদেশ · ৩% অন্য)',
    },
    termId: 'model',
    termLabel: { en: 'Model', bn: 'মডেল' },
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
    legend: {
      en: 'Equal slices = pure guess (12.5% each — missing from your notes)',
      bn: 'সমান ভাগ = শুধু অনুমান (প্রতিটি ১২.৫% — আপনার নোটে নেই)',
    },
    termId: 'context',
    termLabel: { en: 'Context', bn: 'প্রেক্ষাপট' },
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

/** Keeps slice 0 centred upright at 12 o'clock before the first spin. */
const wheelStart = (sentence: Sentence) =>
  sentence.id === 'known' ? 50 + (100 - sentence.words[0].share) / 2 : -sentence.words[0].share / 2;

function Wheel({ sentence, spins }: { sentence: Sentence; spins: number }) {
  const { pick } = useT();
  const base = wheelStart(sentence);
  const starts = sentence.words.map(
    (_, i) => base + sentence.words.slice(0, i).reduce((sum, w) => sum + w.share, 0),
  );
  const middle = (i: number) => starts[i] + sentence.words[i].share / 2;
  const targetMod = ((middle(landing(sentence, spins)) % 100) + 100) % 100;
  const turn = spins === 0 ? 0 : spins * 1080 - targetMod * 3.6;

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
              transform={`rotate(${middle(i) * 3.6}) translate(0 ${w.share > 50 ? -44 : -72})`}
              textAnchor="middle"
              fontSize={w.share > 50 ? 24 : 16}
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
  const isPrivate = sentence.id === 'private';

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
        <div className="ab-spin-actions">
          <button type="button" className="btn" onClick={() => setSpins(spins + 1)}>
            {spins === 0 ? bi('Ask the AI', 'এআইকে জিজ্ঞেস করুন') : bi('Ask again', 'আবার জিজ্ঞেস করুন')}
          </button>
          {isPrivate && spins === 1 && (
            <span className="ab-hint-nudge office-pop">
              {bi('Tap again — see if the year changes!', 'আবার চাপুন — দেখুন সাল বদলায় কি না!')}
            </span>
          )}
        </div>
        <div role="status">
          {spins > 0 ? (
            <>
              <div className="ab-asked-row">
                <small className="muted">{bi('Answers so far:', 'এ পর্যন্ত উত্তর:')}</small>
                <ol className="ab-asked" aria-label={bi('Answers so far', 'এ পর্যন্ত উত্তর')}>
                  {Array.from({ length: Math.min(spins, 4) }, (_, i) => Math.max(spins - 4, 0) + i + 1).map(
                    (n) => (
                      <li key={n} className={isPrivate && spins > 1 ? 'warn' : undefined}>
                        {answer(n)}
                      </li>
                    ),
                  )}
                </ol>
              </div>
              <p className="ab-lesson">{pick(sentence.lesson)}</p>
            </>
          ) : (
            <p className="muted ab-lesson">
              {isPrivate
                ? bi(
                    'Notice every slice is the same size. Spin to see what AI does when it has no facts.',
                    'দেখুন প্রতিটি ভাগ সমান। তথ্য না থাকলে এআই কী করে তা দেখতে চাকা ঘোরান।',
                  )
                : bi(
                    'Look at the wheel on the right: bigger slice means AI is much more likely to pick that word.',
                    'ডানপাশের চাকাটি দেখুন: বড় ভাগ মানে এআই সেই শব্দটিই বেছে নেওয়ার সম্ভাবনা বেশি।',
                  )}
            </p>
          )}
        </div>
      </Card>
      <Card
        title={bi('What AI might say next', 'এআই এরপর যা বলতে পারে')}
        aside={<TermChip id={sentence.termId} label={sentence.termLabel} />}
        className="ab-spin"
      >
        <Wheel key={sentence.id} sentence={sentence} spins={spins} />
        <p className="ab-wheel-legend muted">{pick(sentence.legend)}</p>
      </Card>
    </>
  );
}

/* ---------- 3. Who should do it? ---------- */
const TASKS: { id: string; icon: IconId; task: Bi; short: Bi; ai: boolean; why: Bi }[] = [
  {
    id: 'thanks',
    icon: 'smile',
    task: { en: 'Draft a thank-you email', bn: 'ধন্যবাদ ইমেইলের খসড়া' },
    short: { en: 'Thank-you email', bn: 'ধন্যবাদ ইমেইল' },
    ai: true,
    why: { en: 'You can check it in a minute.', bn: 'এক মিনিটেই দেখে নিতে পারবেন।' },
  },
  {
    id: 'hire',
    icon: 'person',
    task: { en: 'Decide who gets the job', bn: 'কে চাকরি পাবে ঠিক করা' },
    short: { en: 'Who gets the job', bn: 'চাকরি কাকে দেবে' },
    ai: false,
    why: { en: 'People must decide about people.', bn: 'মানুষের সিদ্ধান্ত মানুষকেই নিতে হবে।' },
  },
  {
    id: 'ideas',
    icon: 'idea',
    task: { en: 'Suggest ten event names', bn: 'অনুষ্ঠানের দশটি নাম প্রস্তাব' },
    short: { en: 'Event names', bn: 'অনুষ্ঠানের নাম' },
    ai: true,
    why: { en: 'It is quick, and you choose.', bn: 'দ্রুত হয়, আর বাছাই করেন আপনি।' },
  },
  {
    id: 'figures',
    icon: 'table',
    task: { en: 'Say how much we sold last year', bn: 'গত বছর কত বিক্রি হয়েছে বলা' },
    short: { en: 'Last year’s sales', bn: 'গত বছরের বিক্রি' },
    ai: false,
    why: { en: 'AI does not know your figures.', bn: 'এআই আপনার হিসাব জানে না।' },
  },
  {
    id: 'summary',
    icon: 'short',
    task: { en: 'Shorten your long email', bn: 'আপনার লম্বা ইমেইল ছোট করা' },
    short: { en: 'Shorten email', bn: 'ইমেইল ছোট করা' },
    ai: true,
    why: { en: 'You know what it should say.', bn: 'কী থাকা উচিত তা আপনি জানেন।' },
  },
  {
    id: 'law',
    icon: 'report',
    task: { en: 'Quote a section of a law', bn: 'আইনের ধারা উদ্ধৃত করা' },
    short: { en: 'Law section', bn: 'আইনের ধারা' },
    ai: false,
    why: { en: 'AI can invent section numbers.', bn: 'এআই ধারার নম্বর বানিয়ে দিতে পারে।' },
  },
];

interface SortFeedback {
  right: boolean;
  task: Bi;
  why: Bi;
  aiSide: boolean;
}

export function SortTasks() {
  const { bi, pick, num } = useT();
  const [sorted, setSorted] = useState(0);
  const [answer, setAnswer] = useState<SortFeedback>();
  const now = TASKS.at(sorted);

  const tray = (ai: boolean) => {
    const items = TASKS.slice(0, sorted).filter((t) => t.ai === ai);
    return (
      <button
        type="button"
        className="ab-tray"
        disabled={!now}
        onClick={() => {
          if (!now) return;
          const right = now.ai === ai;
          setAnswer({ right, task: now.short, why: now.why, aiSide: ai });
          if (right) setSorted(sorted + 1);
        }}
      >
        {ai ? <Robot /> : <Icon id="person" />}
        <b>{ai ? bi('AI drafts it', 'এআই খসড়া করবে') : bi('I do it myself', 'আমি নিজে করব')}</b>
        <span className="ab-done" aria-label={bi('Sorted jobs', 'ভাগ করা কাজ')}>
          {items.map((t) => (
            <span key={t.id} className="ab-done-chip office-pop">
              <Icon id={t.icon} />
              <span>{pick(t.short)}</span>
            </span>
          ))}
        </span>
      </button>
    );
  };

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
            <p className="ab-summary">
              {bi(
                'AI is great for drafts and ideas. You own facts, laws, and decisions about people.',
                'খসড়া ও ধারণার জন্য এআই দারুণ। তথ্য, আইন ও মানুষের সিদ্ধান্ত আপনার।',
              )}
            </p>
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
        <p role="status" className={now && answer ? (answer.right ? 'right' : 'wrong') : undefined}>
          {!now ? (
            <span className="muted">
              {bi('Review both columns to see the pattern.', 'দুই পাশের তালিকা মিলিয়ে দেখুন।')}
            </span>
          ) : answer ? (
            answer.right ? (
              <>
                <b>
                  ✓ {pick(answer.task)} →{' '}
                  {answer.aiSide ? bi('AI drafts it', 'এআই খসড়া করবে') : bi('I do it myself', 'আমি নিজে করব')}.
                </b>{' '}
                {pick(answer.why)}
              </>
            ) : (
              <>
                <b>{bi('Careful.', 'সাবধান।')}</b> {pick(answer.why)}{' '}
                <span>{bi('Try the other side.', 'অন্য পাশ বেছে নিন।')}</span>
              </>
            )
          ) : (
            bi('Tap the left or the right box to sort this card.', 'কার্ডটি ভাগ করতে বাঁয়ে বা ডানে চাপ দিন।')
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

interface Kind {
  id: string;
  icon: IconId;
  name: Bi;
  ask: Bi;
  notes: Bi[];
  sample: (a: string, b: string, c: string) => Bi;
}

const KINDS: Kind[] = [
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
    sample: (a, b, c) => ({
      en: `Notice: Please be informed that ${a || '[what?]'} (${b || '[when?]'}). ${c ? `${c}.` : ''} Thank you for your cooperation.`,
      bn: `নোটিশ: জানানো যাচ্ছে যে, ${b || '[কখন?]'} ${a || '[কী?]'} থাকবে। ${c ? `${c}।` : ''} সহযোগিতার জন্য ধন্যবাদ।`,
    }),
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
    sample: (a, b, c) => ({
      en: `Dear colleagues, please join us for ${a || '[what?]'} on ${b || '[when?]'}${c ? ` in ${c}` : ''}. We hope to see you there!`,
      bn: `প্রিয় সহকর্মী, ${b || '[কখন?]'} ${c ? `${c}-এ ` : ''}${a || '[কী?]'}-এ যোগ দেওয়ার জন্য আন্তরিক আমন্ত্রণ রইল।`,
    }),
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
    sample: (a, b, c) => ({
      en: `Thank you all for ${a || '[what?]'} on ${b || '[when?]'}. We really appreciate that ${c || 'everyone helped out'}.`,
      bn: `${b || '[কখন?]'} ${a || '[কী?]'} করার জন্য সবাইকে ধন্যবাদ। ${c ? `${c} — এর জন্য আমরা কৃতজ্ঞ।` : 'আপনাদের পরিশ্রমের জন্য কৃতজ্ঞ।'}`,
    }),
  },
];

export function YourNotes() {
  const { bi, pick } = useT();
  const [kind, setKind] = useState(KINDS[0]);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [showSample, setShowSample] = useState(false);
  const value = (i: number) => typed[kind.id + i] ?? pick(kind.notes[i]);
  const parts = FIELDS.map((_, i) => value(i).trim());
  const notes = parts.filter(Boolean).join('\n');
  const sampleText = pick(kind.sample(parts[0], parts[1], parts[2]));

  return (
    <>
      <Card className="ab-your-card">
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
                rows={3}
                value={value(i)}
                onChange={(e) => setTyped({ ...typed, [kind.id + i]: e.target.value })}
              />
            </label>
          ))}
        </div>
        <div className="ab-anatomy">
          <div>
            <TermChip id="prompt" label={{ en: 'Prompt', bn: 'প্রম্পট' }} />
            <span>{bi('Your request + tone', 'আপনার নির্দেশ ও ধরন')}</span>
          </div>
          <div>
            <TermChip id="context" label={{ en: 'Context', bn: 'প্রেক্ষাপট' }} />
            <span>{bi('Your 3 facts — stops guessing', 'আপনার ৩টি তথ্য — অনুমান থামায়')}</span>
          </div>
        </div>
      </Card>

      <div className="ab-use-right">
        <CopyPrompt
          text={
            notes &&
            `${pick(kind.ask)} ${bi('Use only these facts:', 'শুধু এই তথ্যগুলো ব্যবহার করো:')}\n${notes}`
          }
        />
        <div className="ab-sample-wrap">
          <button
            type="button"
            className="ab-sample-toggle"
            aria-expanded={showSample}
            onClick={() => setShowSample((s) => !s)}
          >
            <span>
              {showSample
                ? bi('Hide sample AI output', 'নমুনা এআই উত্তর লুকান')
                : bi('Preview sample AI output', 'নমুনা এআই উত্তর দেখুন')}
            </span>
            <span aria-hidden="true">{showSample ? '▴' : '▾'}</span>
          </button>
          {showSample && (
            <div className="ab-sample-box office-pop">
              <div className="ab-sample-head">
                <TermChip id="output" label={{ en: 'Output', bn: 'আউটপুট' }} />
                <small className="muted">{bi('Example draft — always verify', 'নমুনা খসড়া — সবসময় যাচাই করুন')}</small>
              </div>
              <p>{sampleText}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------- 5. Remember ---------- */
const RECAP_TERMS: { id: string; label: Bi }[] = [
  { id: 'model', label: { en: 'Model', bn: 'মডেল' } },
  { id: 'prompt', label: { en: 'Prompt', bn: 'প্রম্পট' } },
  { id: 'token', label: { en: 'Token', bn: 'টোকেন' } },
  { id: 'context', label: { en: 'Context', bn: 'প্রেক্ষাপট' } },
  { id: 'output', label: { en: 'Output', bn: 'আউটপুট' } },
];

export function Remember() {
  const { bi } = useT();
  return (
    <>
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
      <div className="ab-recap-bar">
        <span className="muted">{bi('Want to try a word again?', 'কোনো শব্দ আবার দেখতে চান?')}</span>
        <div className="ab-recap-chips">
          {RECAP_TERMS.map((t) => (
            <TermChip key={t.id} id={t.id} label={t.label} />
          ))}
        </div>
      </div>
    </>
  );
}
