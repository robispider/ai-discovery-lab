import { useState, type ReactNode } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Robot, type IconId, type Look } from '../art';
import { AiAnswer, Choices, CopyPrompt, Quiz, Recall, Says, type Question } from '../kit';
import { CharterExcerpt } from '../sources/CharterExcerpt';
import { CHARTER_PROMPT, MOPA_CHARTER } from '../sources/mopa-charter';
import './which-tool.css';

/* ---------- 1. One message, four assistants ---------- */
const ASSISTANTS: { name: string; color: string; reply: Bi }[] = [
  {
    name: 'ChatGPT',
    color: 'var(--c1)',
    reply: { en: 'We are sorry your parcel is late.', bn: 'পার্সেল দেরি হওয়ায় আমরা দুঃখিত।' },
  },
  {
    name: 'Gemini',
    color: 'var(--c5)',
    reply: { en: 'Sorry for the delay with your parcel.', bn: 'আপনার পার্সেলে দেরির জন্য দুঃখিত।' },
  },
  {
    name: 'Copilot',
    color: 'var(--c3)',
    reply: { en: 'We apologise for the late delivery.', bn: 'দেরিতে পৌঁছানোর জন্য ক্ষমা চাইছি।' },
  },
  {
    name: 'Claude',
    color: 'var(--c2)',
    reply: { en: 'We are sorry you are still waiting.', bn: 'আপনাকে অপেক্ষা করানোয় আমরা দুঃখিত।' },
  },
];

function AnyOfThem() {
  const { t, bi, pick } = useT();
  const [asked, setAsked] = useState<string[]>([]);
  return (
    <Card className="wt-ask">
      <p className="office-prompt office-big">
        {bi(
          'Say sorry to a customer whose parcel is late.',
          'পার্সেল দেরি হয়েছে, গ্রাহকের কাছে দুঃখ প্রকাশ করো।',
        )}
      </p>
      <div className="wt-four">
        {ASSISTANTS.map(({ name, color, reply }) => {
          const on = asked.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => !on && setAsked([...asked, name])}
              style={{ borderColor: on ? color : undefined }}
            >
              <span className="wt-reply">
                {on && <span className="office-say office-pop">{pick(reply)}</span>}
              </span>
              <Robot mood={on ? 'happy' : 'flat'} color={color} />
              <b>{name}</b>
            </button>
          );
        })}
      </div>
      <p role="status" className="office-big">
        {asked.length === ASSISTANTS.length ? (
          <b>
            {bi(
              'All four can do it. Use the one your office allows.',
              'চারটিই পারে। অফিস যেটির অনুমতি দেয়, সেটি নিন।',
            )}
          </b>
        ) : (
          bi('Tap each one. Which is best?', 'প্রতিটিতে চাপ দিন। কোনটি সেরা?')
        )}
      </p>
      <p className="muted office-note">{t('office.example')}</p>
    </Card>
  );
}

/* ---------- 2. What each tool gives you ---------- */

/** Lines of writing; the last one is shorter. */
const lines = (x: number, ys: number[], width: number) =>
  ys.map((y, i) => `M${x} ${y}h${i === ys.length - 1 ? width * 0.6 : width}`).join('');

/** What comes out of the tool, drawn. */
const RESULTS: Record<string, ReactNode> = {
  write: (
    <>
      <path d="M75 8h90v124H75z" fill="var(--card)" />
      <path d="M87 24h36" stroke="var(--accent)" strokeWidth="6" />
      <path d={lines(87, [42, 54, 66, 78, 90], 66)} stroke="var(--line-strong)" strokeWidth="4" />
      <path d="M87 116c8-14 10 8 18-4s8 6 20-2" fill="none" strokeWidth="2.5" />
    </>
  ),
  files: (
    <>
      <path d="M30 16h70v108H30z" fill="var(--card)" />
      <path d={lines(40, [32, 44, 80, 92, 104], 50)} stroke="var(--line-strong)" strokeWidth="4" />
      <path d="M38 62h54" stroke="var(--warn)" strokeWidth="12" opacity="0.45" />
      <path d="M96 62h34" fill="none" stroke="var(--warn)" strokeWidth="3" strokeDasharray="5 5" />
      <path d="M132 34h84v50h-50l-14 14V84h-20z" fill="var(--accent-soft)" />
      <path d={lines(144, [50, 64], 60)} strokeWidth="4" />
    </>
  ),
  excel: (
    <>
      <path d="M50 12h140v26H50z" fill="var(--accent-soft)" />
      <text x="60" y="31" fontSize="16">
        =SUM(B1:B3)
      </text>
      <path d="M50 46h140v84H50zM50 67h140M50 88h140M50 109h140M120 46v84" fill="var(--card)" />
      <path d="M121 110h68v19h-68z" fill="var(--congested)" stroke="none" />
      <path d="M134 57h24M134 78h32M134 99h20M134 120h40M62 57h40M62 78h30M62 99h36" strokeWidth="4" />
    </>
  ),
  poster: (
    <>
      <path d="M72 6h96v128H72z" fill="var(--congested)" />
      <path d="M86 26h68M98 40h44" strokeWidth="7" />
      <circle cx="152" cy="64" r="9" fill="var(--warn)" stroke="none" />
      <path d="M72 134v-26q48-24 96 0v26z" fill="var(--c7)" />
      <path d="M112 108V88" strokeWidth="6" />
      <circle cx="112" cy="74" r="20" fill="var(--c1)" />
    </>
  ),
  voice: (
    <>
      <circle cx="46" cy="70" r="30" fill="var(--accent)" />
      <path d="M38 54v32l24-16z" fill="var(--card)" stroke="none" />
      <path
        d="M96 60v20M110 44v52M124 54v32M138 30v80M152 46v48M166 58v24M180 40v60M194 54v32M208 62v16"
        stroke="var(--accent)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </>
  ),
};

const EXAMPLES: { id: string; name: Bi; text: Bi; passes: boolean[] }[] = [
  {
    id: 'a',
    name: { en: 'Classroom answer A', bn: 'শ্রেণিকক্ষের উত্তর ক' },
    text: {
      en: 'Use the ministry’s website form. The fee is Tk 2 per page and you should hear back within 20 calendar days. You can track the request online.',
      bn: 'মন্ত্রণালয়ের ওয়েবসাইটের ফরম ব্যবহার করুন। ফি প্রতি পৃষ্ঠা ২ টাকা এবং ২০ ক্যালেন্ডার দিনের মধ্যে উত্তর পাবেন। অনলাইনে আবেদনের অবস্থা দেখতে পারবেন।',
    },
    passes: [false, false, false],
  },
  {
    id: 'b',
    name: { en: 'Classroom answer B', bn: 'শ্রেণিকক্ষের উত্তর খ' },
    text: {
      en:
        MOPA_CHARTER.fields.map(({ value }) => value.en).join(' ') +
        ' Online tracking is not stated in this source. Source: Administration, citizen services, row 2.',
      bn:
        MOPA_CHARTER.fields.map(({ value }) => value.bn).join(' ') +
        ' অনলাইনে আবেদনের অবস্থা দেখার কথা এই উৎসে উল্লেখ নেই। উৎস: প্রশাসন, নাগরিক সেবা, ২ নম্বর সারি।',
    },
    passes: [true, false, true],
  },
];

export function CharterQuestion() {
  const { bi, pick } = useT();
  const [compareBrands, setCompareBrands] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <>
      <div className="office-choices wt-modes" role="group" aria-label={bi('Example', 'উদাহরণ')}>
        <button type="button" aria-pressed={!compareBrands} onClick={() => setCompareBrands(false)}>
          {bi('Charter question', 'চার্টার নিয়ে প্রশ্ন')}
        </button>
        <button type="button" aria-pressed={compareBrands} onClick={() => setCompareBrands(true)}>
          {bi('Four assistants', 'চারটি সহকারী')}
        </button>
      </div>
      {compareBrands ? (
        <AnyOfThem />
      ) : (
        <>
          <Card title={bi('A citizen asks', 'একজন নাগরিকের প্রশ্ন')}>
            <p className="office-big">
              {bi(
                'Which form do I use to request information from MOPA? What does it cost, how long does it take, and can I track it online?',
                'জনপ্রশাসন মন্ত্রণালয়ের কাছে তথ্য চাইতে কোন ফরম লাগবে? ফি কত, কত সময় লাগবে এবং অনলাইনে আবেদনের অবস্থা দেখা যাবে কি?',
              )}
            </p>
            <CharterExcerpt />
            <button className="btn" type="button" aria-expanded={shown} onClick={() => setShown(!shown)}>
              {bi('Show sample answer', 'নমুনা উত্তর দেখুন')}
            </button>
          </Card>
          <AiAnswer>
            <div className="wt-answer-scene">
              <Robot mood={shown ? 'happy' : 'flat'} />
              {shown && <p className="office-say office-pop">{pick(EXAMPLES[0].text)}</p>}
            </div>
          </AiAnswer>
        </>
      )}
    </>
  );
}

const CAPABILITIES: {
  id: string;
  icon: IconId;
  name: Bi;
  reads: Bi;
  returns: Bi;
  check: Bi;
  tool: string;
  help: string;
}[] = [
  {
    id: 'search',
    icon: 'screen',
    name: { en: 'Public web search', bn: 'ওয়েবে প্রকাশ্য তথ্য খোঁজা' },
    reads: { en: 'Public websites and search results.', bn: 'প্রকাশ্য ওয়েবসাইট ও অনুসন্ধানের ফল।' },
    returns: { en: 'Candidate pages and links.', bn: 'সম্ভাব্য পৃষ্ঠা ও লিংক।' },
    check: {
      en: 'Open the official page and check its date and service row.',
      bn: 'সরকারি পৃষ্ঠা খুলে তারিখ ও সেবার সারি মিলিয়ে নিন।',
    },
    tool: 'ChatGPT Search',
    help: 'https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt',
  },
  {
    id: 'document',
    icon: 'report',
    name: { en: 'Document lookup', bn: 'নথির ভেতর তথ্য খোঁজা' },
    reads: { en: 'The saved or attached excerpt.', bn: 'সংরক্ষিত বা সংযুক্ত নথির অংশ।' },
    returns: { en: 'An answer with a passage or row to inspect.', bn: 'যাচাইয়ের জন্য অনুচ্ছেদ বা সারিসহ উত্তর।' },
    check: {
      en: 'Open the cited passage and check it supports each claim.',
      bn: 'উৎসের অংশ খুলে দেখুন প্রতিটি দাবির পক্ষে তথ্য আছে কি না।',
    },
    tool: 'Gemini Notebook',
    help: 'https://support.google.com/gemininotebook/answer/16179559',
  },
  {
    id: 'ocr',
    icon: 'picture',
    name: { en: 'Scanned-text extraction (OCR)', bn: 'স্ক্যান থেকে লেখা তোলা (OCR)' },
    reads: { en: 'Pixels in an image or scanned PDF.', bn: 'ছবি বা স্ক্যান করা পিডিএফের দৃশ্যমান অংশ।' },
    returns: { en: 'Selectable or searchable text.', bn: 'নির্বাচন বা অনুসন্ধান করা যায় এমন লেখা।' },
    check: {
      en: 'Compare Bangla dates and memo numbers with the image.',
      bn: 'বাংলা তারিখ ও স্মারক নম্বর ছবির সঙ্গে মিলিয়ে নিন।',
    },
    tool: 'OCRmyPDF + Tesseract',
    help: 'https://ocrmypdf.readthedocs.io/en/latest/introduction.html',
  },
  {
    id: 'calculation',
    icon: 'formula',
    name: { en: 'Spreadsheet calculation', bn: 'স্প্রেডশিটে হিসাব' },
    reads: { en: 'Rows and numeric columns in a spreadsheet.', bn: 'স্প্রেডশিটের সারি ও সংখ্যার কলাম।' },
    returns: { en: 'A result with a formula or calculation method.', bn: 'সূত্র বা হিসাবের পদ্ধতিসহ ফল।' },
    check: {
      en: 'Repeat the sum and confirm the column, units and included rows.',
      bn: 'আবার যোগ করে কলাম, একক ও ব্যবহৃত সারি মিলিয়ে নিন।',
    },
    tool: 'ChatGPT Data Analysis',
    help: 'https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt',
  },
  {
    id: 'connector',
    icon: 'lock',
    name: { en: 'Approved read-only connector', bn: 'অনুমোদিত শুধু-পড়ার সংযোগ' },
    reads: { en: 'Files in an office-approved connected folder.', bn: 'অফিসের অনুমোদিত সংযুক্ত ফোল্ডারের ফাইল।' },
    returns: { en: 'Matching files and references for a draft.', bn: 'খসড়ার জন্য প্রাসঙ্গিক ফাইল ও উৎস।' },
    check: {
      en: 'Check access scope, file version and the cited passage.',
      bn: 'প্রবেশাধিকারের পরিধি, ফাইলের সংস্করণ ও উদ্ধৃত অংশ যাচাই করুন।',
    },
    tool: 'Microsoft 365 Copilot',
    help: 'https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy',
  },
];

const CAPABILITY_ART: Record<string, string> = {
  search: 'write',
  document: 'files',
  ocr: 'poster',
  calculation: 'excel',
  connector: 'files',
};

export function ChooseByJob() {
  const { bi, pick } = useT();
  const [job, setJob] = useState(CAPABILITIES[0]);
  return (
    <>
      <Card title={bi('Choose a capability', 'একটি সক্ষমতা বাছুন')} className="wt-jobs">
        <Choices
          look="stack"
          label={bi('Capabilities', 'সক্ষমতা')}
          items={CAPABILITIES}
          value={job}
          onPick={setJob}
        />
      </Card>
      <Card className="wt-result wt-capability">
        <svg
          key={job.id}
          viewBox="0 0 240 140"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <g className="office-pop">{RESULTS[CAPABILITY_ART[job.id]]}</g>
        </svg>
        <dl className="office-guide" aria-live="polite">
          <div>
            <dt>{bi('Reads', 'যা পড়ে')}</dt>
            <dd>{pick(job.reads)}</dd>
          </div>
          <div>
            <dt>{bi('Returns', 'যা দেয়')}</dt>
            <dd>{pick(job.returns)}</dd>
          </div>
          <div>
            <dt>{bi('You verify', 'আপনার যাচাই')}</dt>
            <dd>{pick(job.check)}</dd>
          </div>
        </dl>
        <p>
          {bi('Tool example', 'টুলের উদাহরণ')} ·{' '}
          <a href={job.help} target="_blank" rel="noopener noreferrer">
            {job.tool} ↗
          </a>
        </p>
      </Card>
    </>
  );
}

const QUESTIONS: (Question & { task: Bi })[] = [
  {
    id: 'saved',
    name: { en: 'Saved charter', bn: 'সংরক্ষিত চার্টার' },
    answer: 'document',
    task: {
      en: 'You have the dated charter excerpt. Which tool can answer from that copy and point to its row?',
      bn: 'তারিখসহ চার্টারের অংশ আপনার কাছে আছে। কোন টুল এই কপি থেকে উত্তর দিয়ে সারিটি দেখাতে পারবে?',
    },
    why: {
      en: 'Document lookup checks the known copy and points to the row. Use web search if you need the current official version.',
      bn: 'নথিতে খোঁজ করলে জানা কপির সারি পাওয়া যায়। বর্তমান সরকারি সংস্করণ দরকার হলে ওয়েবে খুঁজুন।',
    },
  },
  {
    id: 'live',
    name: { en: 'Current charter', bn: 'বর্তমান চার্টার' },
    answer: 'search',
    task: {
      en: 'You need to see if the ministry has updated its published charter since your copy was saved.',
      bn: 'আপনার কপি সংরক্ষণের পর মন্ত্রণালয় প্রকাশিত চার্টার বদলেছে কি না দেখতে হবে।',
    },
    why: {
      en: 'Use public web search, then compare the official page with the dated copy.',
      bn: 'প্রকাশ্য ওয়েবে খুঁজে সরকারি পৃষ্ঠাটি তারিখসহ কপির সঙ্গে তুলনা করুন।',
    },
  },
  {
    id: 'scan',
    name: { en: 'Scanned circular', bn: 'স্ক্যান করা পরিপত্র' },
    answer: 'ocr',
    task: {
      en: 'You have an image-only Bangla circular. You need selectable text and the exact memo number.',
      bn: 'বাংলা পরিপত্রটি শুধু ছবি হিসেবে আছে। নির্বাচনযোগ্য লেখা আর সঠিক স্মারক নম্বর দরকার।',
    },
    why: {
      en: 'Use OCR, then compare the memo number and date against the image.',
      bn: 'OCR দিয়ে লেখা তুলুন, তারপর স্মারক নম্বর ও তারিখ ছবির সঙ্গে মেলান।',
    },
  },
  {
    id: 'total',
    name: { en: 'Monthly totals', bn: 'মাসিক মোট হিসাব' },
    answer: 'calculation',
    task: {
      en: 'You need a total from numeric rows and a method your colleague can repeat.',
      bn: 'সংখ্যার সারি থেকে মোট দরকার, এমন পদ্ধতিতে যা সহকর্মী আবার করতে পারবেন।',
    },
    why: {
      en: 'Use a spreadsheet calculation and repeat it on the intended rows.',
      bn: 'স্প্রেডশিটে হিসাব করুন ও নির্ধারিত সারিগুলোতে আবার মিলিয়ে নিন।',
    },
  },
  {
    id: 'folder',
    name: { en: 'Office folder', bn: 'অফিসের ফোল্ডার' },
    answer: 'connector',
    task: {
      en: 'Find the current template in an approved internal folder. The tool only needs to read it.',
      bn: 'অনুমোদিত অভ্যন্তরীণ ফোল্ডারে বর্তমান নমুনা খুঁজুন। টুলের শুধু পড়ার দরকার।',
    },
    why: {
      en: 'Use an approved read-only connector and verify the version in the source folder.',
      bn: 'অনুমোদিত শুধু-পড়ার সংযোগ ব্যবহার করুন এবং উৎস ফোল্ডারে সংস্করণ মিলিয়ে নিন।',
    },
  },
];

const LOOKS: Look[] = ['glasses', 'long', 'short'];

export function PickTool() {
  const { pick } = useT();
  return (
    <div className="wt-capability-quiz">
      <Quiz
        questions={QUESTIONS}
        options={CAPABILITIES}
        ask={{ en: 'Which capability fits this job?', bn: 'কোন সক্ষমতা এই কাজের উপযুক্ত?' }}
        retry={{
          en: 'Check what the tool needs to read and what you need to verify.',
          bn: 'টুলকে কী পড়তে হবে এবং আপনাকে কী যাচাই করতে হবে দেখুন।',
        }}
        scene={(question, choice) => (
          <Says
            look={LOOKS[QUESTIONS.indexOf(question) % LOOKS.length]}
            color="var(--c3)"
            mood={choice === question.answer ? 'happy' : choice ? 'flat' : 'angry'}
          >
            {pick(question.task)}
          </Says>
        )}
      />
    </div>
  );
}

const CRITERIA = [
  {
    id: 'facts',
    name: { en: 'Accurate facts and conditions', bn: 'সঠিক তথ্য ও শর্ত' },
    correction: {
      en: 'Keep actual cost as a possibility and both working-day limits with the third-party condition.',
      bn: 'প্রকৃত খরচের কথাসহ দুইটি কার্যদিবসের সীমা ও তৃতীয় পক্ষের শর্ত রাখুন।',
    },
  },
  {
    id: 'source',
    name: { en: 'Correct source row', bn: 'উৎসের সঠিক সারি' },
    correction: {
      en: 'Cite Administration, citizen services, row 1 (Information provision).',
      bn: 'প্রশাসন, নাগরিক সেবা, ১ নম্বর সারি (তথ্য প্রদান) উল্লেখ করুন।',
    },
  },
  {
    id: 'unknown',
    name: { en: 'Explicit unknown', bn: 'অনুপস্থিত তথ্য স্পষ্ট' },
    correction: {
      en: 'Say online tracking is not stated in this source.',
      bn: 'বলুন অনলাইনে আবেদনের অবস্থা দেখার কথা এই উৎসে উল্লেখ নেই।',
    },
  },
];

export function CompareTools() {
  const { bi } = useT();
  const [live, setLive] = useState(false);
  return (
    <>
      <div className="office-choices wt-modes" role="group" aria-label={bi('Comparison mode', 'তুলনার ধরন')}>
        <button type="button" aria-pressed={!live} onClick={() => setLive(false)}>
          {bi('Offline samples', 'অফলাইন নমুনা')}
        </button>
        <button type="button" aria-pressed={live} onClick={() => setLive(true)}>
          {bi('Compare live tools', 'সরাসরি টুল তুলনা করুন')}
        </button>
      </div>
      {live ? <LiveComparison /> : <OfflineComparison />}
    </>
  );
}

function OfflineComparison() {
  const { bi, pick, num } = useT();
  const [example, setExample] = useState(EXAMPLES[0]);
  const [marked, setMarked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const passed = example.passes.filter(Boolean).length;
  const matches = CRITERIA.filter(({ id }, i) => marked.includes(id) === example.passes[i]).length;
  return (
    <>
      <Card>
        <Choices
          label={bi('Prepared answers', 'প্রস্তুত উত্তর')}
          items={EXAMPLES}
          value={example}
          onPick={(next) => {
            if (next.id !== example.id) {
              setExample(next);
              setMarked([]);
              setChecked(false);
            }
          }}
        />
        <div className="wt-answer-scene">
          <Robot mood={checked && passed === 0 ? 'flat' : 'happy'} />
          <p className="office-say">{pick(example.text)}</p>
        </div>
        <CharterExcerpt />
        <details>
          <summary>{bi('See the prompt used for comparison', 'তুলনার প্রম্পট দেখুন')}</summary>
          <p>{pick(CHARTER_PROMPT)}</p>
        </details>
      </Card>
      <Card title={bi('Mark the checks this answer passes', 'উত্তরটি যেসব যাচাইয়ে উত্তীর্ণ তা চিহ্নিত করুন')}>
        {CRITERIA.map(({ id, name, correction }, i) => (
          <div key={id}>
            <label className="office-confirm">
              <input
                type="checkbox"
                checked={marked.includes(id)}
                onChange={(event) => {
                  setMarked(event.target.checked ? [...marked, id] : marked.filter((entry) => entry !== id));
                  setChecked(false);
                }}
              />
              {pick(name)}
            </label>
            {checked && !example.passes[i] && <p>{pick(correction)}</p>}
          </div>
        ))}
        <button type="button" className="btn" onClick={() => setChecked(true)}>
          {bi('Check my review', 'আমার যাচাই মিলিয়ে দেখুন')}
        </button>
        {checked && (
          <p role="status">
            {bi(
              'Answer score: ' + passed + '/3. Your review: ' + matches + '/3.',
              'উত্তরের নম্বর: ' + num(passed) + '/৩। আপনার যাচাই: ' + num(matches) + '/৩।',
            )}
          </p>
        )}
      </Card>
    </>
  );
}

/* ---------- 4. Score two tools ---------- */
const TESTS: { id: string; icon: IconId; name: Bi; prompt: Bi }[] = [
  { id: 'charter', icon: 'report', name: { en: 'Charter', bn: 'চার্টার' }, prompt: CHARTER_PROMPT },
  {
    id: 'reply',
    icon: 'reply',
    name: { en: 'Reply', bn: 'উত্তর' },
    prompt: {
      en: 'Write a polite reply to a customer whose order is five days late. Say sorry and ask for the order number. Use under 80 words.',
      bn: 'পাঁচ দিন দেরি হওয়া অর্ডারের গ্রাহককে একটি ভদ্র উত্তর লেখো। দুঃখ প্রকাশ করো এবং অর্ডার নম্বর চাও। ৮০ শব্দের মধ্যে রাখো।',
    },
  },
  {
    id: 'translate',
    icon: 'translate',
    name: { en: 'Translation', bn: 'অনুবাদ' },
    prompt: {
      en: 'Translate into formal Bangla: “The office will open one hour later on Thursday.”',
      bn: 'আনুষ্ঠানিক ইংরেজিতে অনুবাদ করো: “বৃহস্পতিবার অফিস এক ঘণ্টা দেরিতে খুলবে।”',
    },
  },
  {
    id: 'ideas',
    icon: 'idea',
    name: { en: 'Ideas', bn: 'ধারণা' },
    prompt: {
      en: 'Suggest five low-cost ways to welcome a new colleague. Give one sentence for each.',
      bn: 'নতুন সহকর্মীকে কম খরচে স্বাগত জানানোর পাঁচটি উপায় বলো। প্রতিটির জন্য একটি বাক্য লেখো।',
    },
  },
];

const GENERAL_CHECKS: Bi[] = [
  { en: 'The facts are right', bn: 'তথ্যগুলো ঠিক' },
  { en: 'It sounds like us', bn: 'আমাদের মতো শোনায়' },
  { en: 'I changed very little', bn: 'সামান্যই বদলাতে হলো' },
];

function LiveComparison() {
  const { bi, pick, num } = useT();
  const [test, setTest] = useState(TESTS[0]);
  /** Stars given, as "tool-check". */
  const [stars, setStars] = useState<string[]>([]);
  const checks = test.id === 'charter' ? CRITERIA.map(({ name }) => name) : GENERAL_CHECKS;
  const tools = [bi('First tool', 'প্রথম টুল'), bi('Second tool', 'দ্বিতীয় টুল')];
  const scores = tools.map((_, i) => stars.filter((s) => s.startsWith(String(i))).length);
  const winner = scores[0] === scores[1] ? undefined : tools[scores[0] > scores[1] ? 0 : 1];
  const [high, low] = [Math.max(...scores), Math.min(...scores)];
  return (
    <>
      <Card>
        <Choices
          look="tiles"
          label={bi('Prompts', 'প্রম্পট')}
          items={TESTS}
          value={test}
          onPick={(next) => {
            if (test.id !== next.id) {
              setTest(next);
              setStars([]);
            }
          }}
        />
        <div className="wt-score">
          <span />
          {tools.map((tool, i) => (
            <div key={tool} className={winner === tool ? 'wt-winner' : undefined}>
              <Robot color={i ? 'var(--c5)' : 'var(--c1)'} mood={scores[i] ? 'happy' : 'flat'} />
              <b>{tool}</b>
            </div>
          ))}
          {checks.map((check, row) => [
            <span key={check.en}>{pick(check)}</span>,
            ...tools.map((tool, i) => {
              const id = `${i}-${row}`;
              const on = stars.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${tool}: ${pick(check)}`}
                  onClick={() => setStars(on ? stars.filter((s) => s !== id) : [...stars, id])}
                >
                  {on && <span className="office-pop">★</span>}
                </button>
              );
            }),
          ])}
        </div>
        <p role="status">
          <b>
            {winner
              ? bi(`${winner} wins ${high} to ${low}`, `${winner} এগিয়ে: ${num(high)}–${num(low)}`)
              : bi('Tap a box to give a star.', 'তারা দিতে ঘরে চাপ দিন।')}
          </b>
        </p>
      </Card>
      <div>
        {test.id === 'charter' && <CharterExcerpt />}
        <CopyPrompt text={pick(test.prompt)} title={bi('Run this in two tools', 'দুটি টুলে এটি চালান')} />
      </div>
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'screen',
          word: { en: 'Search', bn: 'অনুসন্ধান' },
          text: { en: 'Find and open the current official page.', bn: 'বর্তমান সরকারি পৃষ্ঠাটি খুঁজে খুলুন।' },
        },
        {
          icon: 'report',
          word: { en: 'Look up', bn: 'নথিতে খোঁজা' },
          text: {
            en: 'Use a specific document and verify its cited passage.',
            bn: 'নির্দিষ্ট নথি ব্যবহার করে উল্লেখ করা অংশ মিলিয়ে নিন।',
          },
        },
        {
          icon: 'formula',
          word: { en: 'Calculate', bn: 'হিসাব' },
          text: { en: 'Repeat the calculation independently.', bn: 'আলাদাভাবে আবার হিসাব করে দেখুন।' },
        },
      ]}
    />
  );
}
