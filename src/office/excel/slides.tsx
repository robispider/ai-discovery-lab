import { useState, type ReactNode } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Choices, CopyPrompt, Recall } from '../kit';
import './excel.css';

/* ---------- The sheet: A Item, B Team, C Cost ---------- */
const PAPER: Bi = { en: 'Paper', bn: 'কাগজ' };
const INK: Bi = { en: 'Ink', bn: 'কালি' };
const SALES: Bi = { en: 'Sales', bn: 'বিক্রয়' };
const HR: Bi = { en: 'HR', bn: 'এইচআর' };
const ROWS: { item: Bi; team: Bi; cost: number }[] = [
  { item: PAPER, team: SALES, cost: 500 },
  { item: INK, team: HR, cost: 900 },
  { item: PAPER, team: HR, cost: 300 },
  { item: { en: 'Chairs', bn: 'চেয়ার' }, team: SALES, cost: 2000 },
  { item: PAPER, team: HR, cost: 200 },
  { item: INK, team: SALES, cost: 600 },
];
const HEADS: Bi[] = [
  { en: 'Item', bn: 'পণ্য' },
  { en: 'Team', bn: 'দল' },
  { en: 'Cost', bn: 'খরচ' },
];
const isPaper = (i: number) => ROWS[i].item === PAPER;

/** Looks like Excel: letters on top, numbers on the left. `cost` draws the last cell of a row. */
function Sheet({
  cost,
  rowClass,
  foot,
}: {
  cost: (i: number) => ReactNode;
  rowClass: (i: number) => string | undefined;
  foot?: ReactNode;
}) {
  const { pick, num } = useT();
  return (
    <table className="ex-sheet">
      <thead>
        <tr>
          <td />
          {['A', 'B', 'C'].map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">{num(1)}</th>
          {HEADS.map((h) => (
            <td key={h.en}>
              <b>{pick(h)}</b>
            </td>
          ))}
        </tr>
        {ROWS.map((r, i) => (
          <tr key={i} className={rowClass(i)}>
            <th scope="row">{num(i + 2)}</th>
            <td>{pick(r.item)}</td>
            <td>{pick(r.team)}</td>
            <td>{cost(i)}</td>
          </tr>
        ))}
        {foot && (
          <tr className="foot">
            <th scope="row">{num(8)}</th>
            <td colSpan={3}>{foot}</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export function AddByHand() {
  const { bi, pick, num } = useT();
  const [picked, setPicked] = useState<number[]>([]);
  const total = picked.reduce((sum, i) => sum + ROWS[i].cost, 0);
  const done = picked.length === 3 && picked.every(isPaper);
  const stray = picked.find((i) => !isPaper(i));
  return (
    <>
      <Card>
        <Sheet
          rowClass={(i) => (picked.includes(i) ? (isPaper(i) ? 'hit' : 'miss') : undefined)}
          cost={(i) => (
            <button
              type="button"
              aria-pressed={picked.includes(i)}
              aria-label={`${pick(ROWS[i].item)}, ${num(ROWS[i].cost)}`}
              onClick={() => setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])}
            >
              {num(ROWS[i].cost)}
            </button>
          )}
        />
      </Card>
      <Card title={bi('How much did paper cost?', 'কাগজে কত খরচ হয়েছে?')}>
        <p className="ex-total" key={total}>
          {num(total)}
        </p>
        <p role="status" className="office-big">
          {done
            ? bi(
                'Correct! That was 6 rows. Now imagine 5,000.',
                'ঠিক! এখানে ছিল ৬টি সারি। এবার ৫,০০০ সারি ভাবুন।',
              )
            : stray !== undefined
              ? bi(
                  `${pick(ROWS[stray].item)} is not paper. Tap it again.`,
                  `${pick(ROWS[stray].item)} তো কাগজ নয়। আবার চাপ দিন।`,
                )
              : bi('Tap every paper cost.', 'কাগজের প্রতিটি খরচে চাপ দিন।')}
        </p>
      </Card>
    </>
  );
}

/* ---------- Plain words become a formula ---------- */
interface Wish {
  id: string;
  name: Bi;
  /** Pieces of the formula; `col` gives a piece the colour of that column. */
  formula: { text: string | Bi; col?: 'a' | 'c' }[];
  uses: (cost: number, i: number) => boolean;
  result: (used: number[]) => number;
  says: Bi;
}

const add = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const RANGE_A = { text: 'A2:A7', col: 'a' as const };
const RANGE_C = { text: 'C2:C7', col: 'c' as const };

const WISHES: Wish[] = [
  {
    id: 'all',
    name: { en: 'Add up all the costs', bn: 'সব খরচ যোগ করো' },
    formula: [{ text: '=SUM(' }, RANGE_C, { text: ')' }],
    uses: () => true,
    result: add,
    says: { en: 'Add everything in column C.', bn: 'C কলামের সব যোগ করে।' },
  },
  {
    id: 'paper',
    name: { en: 'Add up only the paper', bn: 'শুধু কাগজের খরচ যোগ করো' },
    formula: [
      { text: '=SUMIF(' },
      RANGE_A,
      { text: { en: ',"Paper",', bn: ',"কাগজ",' } },
      RANGE_C,
      { text: ')' },
    ],
    uses: (_, i) => isPaper(i),
    result: add,
    says: { en: 'Where column A says Paper, add column C.', bn: 'A কলামে কাগজ থাকলে C কলাম যোগ করে।' },
  },
  {
    id: 'count',
    name: { en: 'Count the costs over 550', bn: '৫৫০-এর বেশি খরচ কয়টি গোনো' },
    formula: [{ text: '=COUNTIF(' }, RANGE_C, { text: ',">550")' }],
    uses: (cost) => cost > 550,
    result: (xs) => xs.length,
    says: { en: 'Count the cells in column C above 550.', bn: 'C কলামে ৫৫০-এর বেশি ঘরগুলো গোনে।' },
  },
  {
    id: 'max',
    name: { en: 'Find the biggest cost', bn: 'সবচেয়ে বড় খরচ খোঁজো' },
    formula: [{ text: '=MAX(' }, RANGE_C, { text: ')' }],
    uses: () => true,
    result: (xs) => Math.max(...xs),
    says: { en: 'Show the biggest number in column C.', bn: 'C কলামের সবচেয়ে বড় সংখ্যা দেখায়।' },
  },
];

export function SayItInWords() {
  const { bi, pick, num } = useT();
  const [wish, setWish] = useState(WISHES[1]);
  const [costs, setCosts] = useState(ROWS.map((r) => r.cost));
  const used = costs.map((c, i) => wish.uses(c, i));
  const result = wish.result(costs.filter((_, i) => used[i]));
  const readsA = wish.formula.includes(RANGE_A);
  return (
    <>
      <Card title={bi('Say what you want', 'কী চান বলুন')}>
        <Choices look="stack" label={bi('Requests', 'অনুরোধ')} items={WISHES} value={wish} onPick={setWish} />
        <p className="ex-formula" key={wish.id}>
          {wish.formula.map((f, i) => (
            <span key={i} className={f.col && `ex-${f.col}`}>
              {typeof f.text === 'string' ? f.text : pick(f.text)}
            </span>
          ))}
        </p>
        <p>{pick(wish.says)}</p>
      </Card>
      <Card className={readsA ? 'ex-live reads-a' : 'ex-live'}>
        <Sheet
          rowClass={(i) => (used[i] ? 'hit' : undefined)}
          cost={(i) => (
            <button
              type="button"
              aria-label={bi(
                `Raise row ${i + 2} from ${costs[i]}`,
                `${num(i + 2)} নম্বর সারির ${num(costs[i])} বাড়ান`,
              )}
              onClick={() => setCosts(costs.map((c, x) => (x === i ? c + 100 : c)))}
            >
              {num(costs[i])}
            </button>
          )}
          foot={
            <output key={`${wish.id}${result}`} className="office-pop">
              = {num(result)}
            </output>
          }
        />
        <p className="muted">
          {bi('Tap a cost to add 100. The answer follows.', 'খরচে চাপ দিলে ১০০ বাড়ে। উত্তরও বদলায়।')}
        </p>
      </Card>
    </>
  );
}

/* ---------- Translate it back ---------- */
/** `there` is written in the other language: Bangla for an English reader, and the reverse. */
const LINES: { text: Bi; there: Bi; back: Bi; changed: boolean; why: Bi }[] = [
  {
    text: { en: 'The office opens at 9 am.', bn: 'অফিস সকাল ৯টায় খোলে।' },
    there: { en: 'অফিস সকাল ৯টায় খোলে।', bn: 'The office opens at 9 am.' },
    back: { en: 'The office opens at 9 am.', bn: 'অফিস সকাল ৯টায় খোলে।' },
    changed: false,
    why: { en: 'Nothing changed.', bn: 'কিছুই বদলায়নি।' },
  },
  {
    text: { en: 'Send the form before Friday.', bn: 'শুক্রবারের আগে ফরম পাঠান।' },
    there: { en: 'শুক্রবারের পরে ফরম পাঠান।', bn: 'Send the form after Friday.' },
    back: { en: 'Send the form after Friday.', bn: 'শুক্রবারের পরে ফরম পাঠান।' },
    changed: true,
    why: { en: '“Before” became “after”.', bn: '“আগে” হয়ে গেছে “পরে”।' },
  },
  {
    text: { en: 'The lift is not working.', bn: 'লিফট চলছে না।' },
    there: { en: 'লিফটটি নষ্ট।', bn: 'The lift is out of order.' },
    back: { en: 'The lift is broken.', bn: 'লিফটটি নষ্ট।' },
    changed: false,
    why: { en: 'New words, same meaning.', bn: 'শব্দ নতুন, অর্থ একই।' },
  },
  {
    text: { en: 'Bring a copy of your ID.', bn: 'পরিচয়পত্রের ফটোকপি আনুন।' },
    there: { en: 'আপনার আসল পরিচয়পত্র আনুন।', bn: 'Bring your original ID.' },
    back: { en: 'Bring your original ID.', bn: 'আসল পরিচয়পত্র আনুন।' },
    changed: true,
    why: { en: '“Copy” became “original”.', bn: '“ফটোকপি” হয়ে গেছে “আসল”।' },
  },
];

export function TranslateBack() {
  const { bi, pick, lang } = useT();
  const [shown, setShown] = useState<number[]>([]);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  return (
    <div className="ex-lines">
      {LINES.map((l, i) => {
        const answer = answers[i];
        const right = answer === l.changed;
        return (
          <section key={l.text.en} className="lab-card">
            <div>
              <small>{bi('Your text', 'আপনার লেখা')}</small>
              <b>{pick(l.text)}</b>
            </div>
            <div>
              <small>{bi('In Bangla', 'ইংরেজিতে')}</small>
              <span lang={lang === 'en' ? 'bn' : 'en'}>{pick(l.there)}</span>
            </div>
            <div>
              <small>{bi('Translated back', 'আবার বাংলায়')}</small>
              {shown.includes(i) ? (
                <b className="office-pop">{pick(l.back)}</b>
              ) : (
                <button
                  type="button"
                  className="btn"
                  aria-label={bi(`Translate back: line ${i + 1}`, `আবার বাংলায়: লাইন ${i + 1}`)}
                  onClick={() => setShown([...shown, i])}
                >
                  ↩ {bi('Turn it back', 'ফিরিয়ে আনুন')}
                </button>
              )}
            </div>
            <div>
              {shown.includes(i) && (
                <>
                  <div className="office-options" role="group" aria-label={pick(l.text)}>
                    {[false, true].map((v) => (
                      <button
                        key={String(v)}
                        type="button"
                        aria-pressed={answer === v}
                        className={answer === v ? (right ? 'right' : 'wrong') : undefined}
                        onClick={() => setAnswers({ ...answers, [i]: v })}
                      >
                        {v ? bi('Changed', 'বদলেছে') : bi('Same', 'একই')}
                      </button>
                    ))}
                  </div>
                  <small role="status">
                    {answer === undefined
                      ? bi('Is the meaning the same?', 'অর্থ কি একই আছে?')
                      : right
                        ? pick(l.why)
                        : bi('Read it once more.', 'আরেকবার পড়ুন।')}
                  </small>
                </>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- Your own sheet or text ---------- */
const JOBS = [
  { id: 'formula', icon: 'formula' as const, name: { en: 'Excel formula', bn: 'এক্সেল সূত্র' } },
  { id: 'translate', icon: 'translate' as const, name: { en: 'Translation', bn: 'অনুবাদ' } },
];
const TEXT: Bi = {
  en: 'The office is closed on Sunday 7 June. Please come on Monday.',
  bn: 'রবিবার ৭ জুন অফিস বন্ধ থাকবে। অনুগ্রহ করে সোমবার আসুন।',
};
const WISH: Bi = { en: 'Add up the cost for the Sales team.', bn: 'বিক্রয় দলের মোট খরচ যোগ করো।' };

export function SheetMaker() {
  const { bi, pick } = useT();
  const [job, setJob] = useState(JOBS[0]);
  const [heads, setHeads] = useState<(string | null)[]>([null, null, null]);
  const [wish, setWish] = useState<string | null>(null);
  const [text, setText] = useState<string | null>(null);
  const names = heads.map((h, i) => h ?? pick(HEADS[i]));
  const want = (wish ?? pick(WISH)).trim();
  const source = (text ?? pick(TEXT)).trim();
  const columns = names
    .map((n, i) => ({ n: n.trim(), c: 'ABC'[i] }))
    .filter((x) => x.n)
    .map((x) => bi(`Column ${x.c} is “${x.n}”.`, `${x.c} কলামে আছে “${x.n}”।`))
    .join(' ');
  const prompt =
    job.id === 'formula'
      ? want &&
        bi(
          `I use Excel. ${columns} Row 1 has the headings.\n${want}\nGive me the formula, explain it in one sentence, and tell me where to paste it.`,
          `আমি এক্সেল ব্যবহার করি। ${columns} ১ নম্বর সারিতে শিরোনাম।\n${want}\nসূত্রটি দাও, এক বাক্যে বুঝিয়ে দাও, আর কোথায় পেস্ট করব বলো।`,
        )
      : source &&
        bi(
          `Translate this into simple Bangla. Keep every name, date and number the same. Then translate it back into English so I can check it.\n\n${source}`,
          `এটি সহজ ইংরেজিতে অনুবাদ করো। সব নাম, তারিখ ও সংখ্যা একই রাখো। তারপর আবার বাংলায় অনুবাদ করে দাও, যাতে আমি মিলিয়ে নিতে পারি।\n\n${source}`,
        );
  return (
    <>
      <Card>
        <Choices label={bi('Jobs', 'কাজ')} items={JOBS} value={job} onPick={setJob} />
        {job.id === 'formula' ? (
          <div className="office-fields ex-own">
            <div className="ex-heads" role="group" aria-label={bi('Your column names', 'আপনার কলামের নাম')}>
              {names.map((n, i) => (
                <label key={i}>
                  <b>{'ABC'[i]}</b>
                  <input
                    value={n}
                    onChange={(e) => setHeads(heads.map((h, x) => (x === i ? e.target.value : h)))}
                  />
                </label>
              ))}
            </div>
            <label>
              <b>{bi('What do you want to know?', 'আপনি কী জানতে চান?')}</b>
              <textarea rows={3} value={wish ?? pick(WISH)} onChange={(e) => setWish(e.target.value)} />
            </label>
          </div>
        ) : (
          <div className="office-fields">
            <label>
              <b>{bi('Your text', 'আপনার লেখা')}</b>
              <textarea rows={5} value={text ?? pick(TEXT)} onChange={(e) => setText(e.target.value)} />
            </label>
          </div>
        )}
      </Card>
      <CopyPrompt text={prompt} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'formula',
          word: { en: 'Say it', bn: 'বলুন' },
          text: { en: 'Name your columns and say what you want.', bn: 'কলামের নাম দিন এবং কী চান বলুন।' },
        },
        {
          icon: 'check',
          word: { en: 'Test it', bn: 'পরীক্ষা' },
          text: {
            en: 'Try the formula on a few rows you can add yourself.',
            bn: 'নিজে যোগ করা যায় এমন কয়েকটি সারিতে সূত্রটি চালান।',
          },
        },
        {
          icon: 'back',
          word: { en: 'Turn it back', bn: 'ফিরিয়ে আনুন' },
          text: { en: 'Translate the text back and compare.', bn: 'লেখাটি আবার আগের ভাষায় এনে মিলিয়ে দেখুন।' },
        },
      ]}
    />
  );
}
