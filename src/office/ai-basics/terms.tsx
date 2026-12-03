import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Icon, Robot } from '../art';
import { Blanks } from '../kit';
import { splitIntoTokens } from './tokenize';

/* ---------- 1. Model: the "brain" inside the tool ---------- */

const MODELS: {
  id: 'fast' | 'deep';
  label: Bi;
  speed: number;
  depth: number;
  analogy: Bi;
  tasks: Bi[];
  sampleReply: Bi;
}[] = [
  {
    id: 'fast',
    label: { en: 'Fast model', bn: 'দ্রুত মডেল' },
    speed: 92,
    depth: 50,
    analogy: {
      en: 'Quick replies for everyday notes — answers in 1–2 seconds.',
      bn: 'প্রতিদিনের ছোট কাজের জন্য দ্রুত উত্তর — ১–২ সেকেন্ডেই তৈরি।',
    },
    tasks: [
      { en: 'Draft a quick thank-you email', bn: 'দ্রুত ধন্যবাদ ইমেইলের খসড়া' },
      { en: 'Shorten a 1-page notice', bn: '১ পাতার নোটিশ ছোট করা' },
      { en: 'Translate a short message', bn: 'ছোট বার্তা অনুবাদ করা' },
    ],
    sampleReply: {
      en: '“Thank you for sending the file on time. We will review it today.”',
      bn: '“সময়মতো ফাইলটি পাঠানোর জন্য ধন্যবাদ। আমরা আজই এটি দেখে নেব।”',
    },
  },
  {
    id: 'deep',
    label: { en: 'Careful model', bn: 'গভীর মডেল' },
    speed: 42,
    depth: 95,
    analogy: {
      en: 'Takes a few extra seconds to think through complex details.',
      bn: 'জটিল বিষয় ভেবে উত্তর দিতে কয়েক সেকেন্ড বেশি সময় নেয়।',
    },
    tasks: [
      { en: 'Check a 10-page report for gaps', bn: '১০ পাতার প্রতিবেদনে ফাঁকফোকর খোঁজা' },
      { en: 'Build a tricky Excel formula', bn: 'জটিল এক্সেল সূত্র তৈরি করা' },
      { en: 'Compare two office circulars', bn: 'দুটি অফিস সার্কুলার তুলনা করা' },
    ],
    sampleReply: {
      en: '“Checked 3 sections: Row 4 total differs by 2,500; deadline is missing on page 2.”',
      bn: '“৩টি অংশ যাচাই করা হয়েছে: সারি ৪-এর যোগফলে ২,৫০০ পার্থক্য; পাতা ২-এ শেষ তারিখ নেই।”',
    },
  },
];

export function ModelDemo() {
  const { bi, pick } = useT();
  const [mode, setMode] = useState<'fast' | 'deep'>('fast');
  const active = MODELS.find((m) => m.id === mode) ?? MODELS[0];

  return (
    <div className="term-stage-grid">
      <Card title={bi('App vs Model', 'অ্যাপ বনাম মডেল')} className="term-card">
        <div className="term-layers" aria-label={bi('Tool versus model', 'টুল বনাম মডেল')}>
          <div className="term-layer-outer">
            <span className="term-badge">{bi('1. The App (Chat Window)', '১. অ্যাপ (চ্যাট উইন্ডো)')}</span>
            <div className="term-app-chips">
              <span>ChatGPT</span>
              <span>Gemini</span>
              <span>Copilot</span>
              <span>Claude</span>
            </div>
            <div className="term-layer-inner">
              <Robot mood="happy" />
              <div>
                <span className="term-badge accent">{bi('2. The Model (Engine)', '২. মডেল (ইঞ্জিন)')}</span>
                <b>{bi('The “brain” inside that predicts words', 'ভেতরের “মস্তিষ্ক” যা শব্দ অনুমান করে')}</b>
              </div>
            </div>
          </div>
        </div>
        <p className="term-note">
          {bi(
            'ChatGPT or Gemini is the app you open. Inside it, you can often switch models — like changing gears in the same car.',
            'ChatGPT বা Gemini হলো অ্যাপ। এর ভেতরেই আপনি মডেল বদলাতে পারেন—একই গাড়ির গিয়ার বদলানোর মতো।',
          )}
        </p>
      </Card>

      <Card title={bi('Try switching the model', 'মডেল বদলে দেখুন')} className="term-card">
        <div className="office-choices" role="group" aria-label={bi('Model types', 'মডেলের ধরন')}>
          {MODELS.map((m) => (
            <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
              {pick(m.label)}
            </button>
          ))}
        </div>

        <div className="term-meters">
          <div>
            <span>{bi('Speed', 'গতি')}</span>
            <div className="term-bar">
              <i style={{ width: `${active.speed}%` }} />
            </div>
          </div>
          <div>
            <span>{bi('Deep checking', 'গভীর বিশ্লেষণ')}</span>
            <div className="term-bar deep">
              <i style={{ width: `${active.depth}%` }} />
            </div>
          </div>
        </div>

        <p className="muted">{pick(active.analogy)}</p>
        <ul className="term-list">
          {active.tasks.map((task) => (
            <li key={task.en}>{pick(task)}</li>
          ))}
        </ul>
        <div className="term-example-pill">{pick(active.sampleReply)}</div>
      </Card>
    </div>
  );
}

/* ---------- 2. Prompt: build a clear request ---------- */

const PROMPT_PARTS: { id: 'tone' | 'fact' | 'limit'; label: Bi; snippet: Bi }[] = [
  {
    id: 'tone',
    label: { en: 'Short & formal', bn: 'ছোট ও আনুষ্ঠানিক' },
    snippet: { en: 'short formal', bn: 'ছোট আনুষ্ঠানিক' },
  },
  {
    id: 'fact',
    label: { en: 'Lift closed Thu 10–2 for repair', bn: 'বৃহঃ ১০–২টা মেরামতে লিফট বন্ধ' },
    snippet: {
      en: 'about the lift being closed Thursday 10 am–2 pm for repairs',
      bn: 'যে মেরামতের জন্য বৃহস্পতিবার সকাল ১০টা–দুপুর ২টা লিফট বন্ধ থাকবে',
    },
  },
  {
    id: 'limit',
    label: { en: 'Under 3 lines', bn: '৩ লাইনের মধ্যে' },
    snippet: { en: 'Keep it under 3 lines.', bn: '৩ লাইনের মধ্যে রাখো।' },
  },
];

export function PromptDemo() {
  const { bi, pick } = useT();
  const [on, setOn] = useState<string[]>([]);
  const has = (id: string) => on.includes(id);
  const toggle = (id: string) => setOn(has(id) ? on.filter((x) => x !== id) : [...on, id]);
  const ready = has('fact');

  const promptEn = `Write a ${has('tone') ? 'short formal ' : ''}notice${
    has('fact') ? ' about the lift being closed Thursday 10 am–2 pm for repairs' : ''
  }.${has('limit') ? ' Keep it under 3 lines.' : ''}`;

  const promptBn = `একটি ${has('tone') ? 'ছোট আনুষ্ঠানিক ' : ''}নোটিশ লেখো${
    has('fact') ? ' যে মেরামতের জন্য বৃহস্পতিবার সকাল ১০টা–দুপুর ২টা লিফট বন্ধ থাকবে' : ''
  }।${has('limit') ? ' ৩ লাইনের মধ্যে রাখো।' : ''}`;

  const replyEn = has('fact')
    ? has('tone')
      ? `Notice: The lift will be closed on Thursday from 10 am to 2 pm for repairs.${
          has('limit') ? '' : ' Please use the stairs during this time. Thank you for your patience.'
        }`
      : `Hi everyone! Just a quick heads-up that the lift won’t work Thursday 10 am–2 pm because of repairs.${
          has('limit') ? '' : ' Hope that’s okay — please take the stairs!'
        }`
    : `Notice: [what?] will be closed on [when?] for [why?]. Please plan ahead.`;

  const replyBn = has('fact')
    ? has('tone')
      ? `নোটিশ: মেরামতের জন্য বৃহস্পতিবার সকাল ১০টা থেকে দুপুর ২টা পর্যন্ত লিফট বন্ধ থাকবে।${
          has('limit') ? '' : ' অনুগ্রহ করে এই সময়ে সিঁড়ি ব্যবহার করুন। ধন্যবাদ।'
        }`
      : `সবাইকে জানাচ্ছি, বৃহস্পতিবার ১০টা–২টা মেরামতের কারণে লিফট চলবে না।${
          has('limit') ? '' : ' কষ্ট করে সিঁড়ি ব্যবহার করবেন!'
        }`
    : `নোটিশ: [কেন?] [কখন?] [কী?] বন্ধ থাকবে। অনুগ্রহ করে আগে থেকেই প্রস্তুত থাকুন।`;

  return (
    <div className="term-stage-grid">
      <Card title={bi('Tap pieces to improve the prompt', 'প্রম্পট ভালো করতে অংশ যোগ করুন')} className="term-card">
        <div className="office-choices stack" role="group" aria-label={bi('Prompt details', 'প্রম্পটের অংশ')}>
          {PROMPT_PARTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={has(p.id)} onClick={() => toggle(p.id)}>
              {has(p.id) ? '✓ ' : '+ '}
              {pick(p.label)}
            </button>
          ))}
        </div>
        <div className="term-bubble you">
          <small>{bi('Your prompt', 'আপনার প্রম্পট')}</small>
          <p>{bi(promptEn, promptBn)}</p>
        </div>
      </Card>

      <Card title={bi('How the AI output changes', 'এআই-এর উত্তর যেভাবে বদলায়')} className="term-card">
        <div className={`term-bubble ai ${ready ? 'ok' : 'warn'}`}>
          <small>{bi('AI reply', 'এআই-এর উত্তর')}</small>
          <p className="term-big-reply">
            <Blanks text={bi(replyEn, replyBn)} />
          </p>
        </div>
        <p className="term-note">
          {ready
            ? bi(
                'Notice how adding your facts removed every [blank], and tone + length shaped the style.',
                'দেখুন, তথ্য যোগ করায় সব [ফাঁকা] পূরণ হয়েছে এবং ধরন ও দৈর্ঘ্য ঠিক হয়েছে।',
              )
            : bi(
                'A vague prompt like “Write a notice” forces AI to leave blanks or make things up. Try tapping the details on the left!',
                '“একটি নোটিশ লেখো”-র মতো অস্পষ্ট প্রম্পটে এআই ফাঁকা রাখে বা বানিয়ে লেখে। বাঁয়ের অংশগুলোতে চাপ দিন!',
              )}
        </p>
      </Card>
    </div>
  );
}

/* ---------- 3. Token: live visual text-chunk splitter ---------- */

const TOKEN_PRESETS: { id: string; label: Bi; sample: Bi }[] = [
  {
    id: 'notice',
    label: { en: 'Office note', bn: 'অফিস নোট' },
    sample: { en: 'Server repair: Sunday 10am', bn: 'সার্ভার মেরামত: রবিবার ১০টা' },
  },
  {
    id: 'long',
    label: { en: 'Long words', bn: 'বড় শব্দ' },
    sample: { en: 'unbelievable rescheduling', bn: 'অননুমোদিত কার্যবিবরণী' },
  },
  {
    id: 'date',
    label: { en: 'Date & ID', bn: 'তারিখ ও কোড' },
    sample: { en: '2026-12-03 Ref #4500', bn: '২০২৬-১২-০৩ নং #৪৫০০' },
  },
];

export function TokenDemo() {
  const { bi, pick, num, lang } = useT();
  const [custom, setCustom] = useState<string | null>(null);
  const [preset, setPreset] = useState(TOKEN_PRESETS[0]);
  const text = custom ?? pick(preset.sample);
  const tokens = splitIntoTokens(text);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="term-stage-grid">
      <Card title={bi('Type or pick a phrase', 'যেকোনো লেখা লিখুন বা বাছুন')} className="term-card">
        <div className="office-choices" role="group" aria-label={bi('Sample phrases', 'নমুনা বাক্যাংশ')}>
          {TOKEN_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={custom === null && preset.id === p.id}
              onClick={() => {
                setPreset(p);
                setCustom(null);
              }}
            >
              {pick(p.label)}
            </button>
          ))}
        </div>

        <label className="term-input-label">
          <b>{bi('Your text', 'আপনার লেখা')}</b>
          <input
            type="text"
            className="term-input"
            value={text}
            maxLength={70}
            placeholder={lang === 'bn' ? 'যেকোনো লেখা লিখুন…' : 'Type any office phrase…'}
            onChange={(e) => setCustom(e.target.value)}
          />
        </label>

        <p className="term-note">
          {bi(
            'Try typing a long word like “unbelievable” or a date like “2026-12-03”. AI breaks long words and numbers into smaller chunks.',
            '“unbelievable” বা “২০২৬-১২-০৩”-এর মতো বড় শব্দ বা তারিখ লিখে দেখুন। এআই বড় শব্দ ও সংখ্যাকে ছোট টুকরায় ভাঙে।',
          )}
        </p>
      </Card>

      <Card title={bi('How AI sees your text (Tokens)', 'এআই আপনার লেখা যেভাবে দেখে (টোকেন)')} className="term-card">
        <div className="term-tokens" aria-label={bi('Token pieces', 'টোকেনের টুকরা')}>
          {tokens.length > 0 ? (
            tokens.map((tok, i) => (
              <span key={`${tok}-${i}`} className={`term-tok t${i % 4} office-pop`}>
                {tok}
              </span>
            ))
          ) : (
            <span className="muted">{bi('Type something on the left…', 'বাঁয়ে কিছু লিখুন…')}</span>
          )}
        </div>

        <div className="term-stat-boxes">
          <div>
            <b className="mono">{num(tokens.length)}</b>
            <span>{bi(tokens.length === 1 ? 'Token' : 'Tokens', 'টি টোকেন')}</span>
          </div>
          <div>
            <b className="mono">{num(words)}</b>
            <span>{bi(words === 1 ? 'Word' : 'Words', 'টি শব্দ')}</span>
          </div>
        </div>

        <p className="term-note">
          {bi(
            'Why it matters: AI tools measure chat limits and costs in tokens — not pages. Pasting huge documents uses more tokens.',
            'কেন জানা জরুরি: এআই টুল পাতা নয়, টোকেন দিয়ে সীমা হিসাব করে। বড় নথি পেস্ট করলে বেশি টোকেন লাগে।',
          )}
        </p>
      </Card>
    </div>
  );
}

/* ---------- 4. Context: what is on the AI's desk right now ---------- */

const CONTEXT_CHIPS: { id: 'hours' | 'year' | 'tone'; label: Bi; detail: Bi }[] = [
  {
    id: 'hours',
    label: { en: 'Office hours: 9 am – 5 pm', bn: 'অফিস সময়: সকাল ৯টা – বিকাল ৫টা' },
    detail: { en: 'Sunday to Thursday', bn: 'রবি থেকে বৃহস্পতিবার' },
  },
  {
    id: 'year',
    label: { en: 'Opened in 2014', bn: 'চালু হয়েছে ২০১৪ সালে' },
    detail: { en: 'Only you know this fact', bn: 'শুধু আপনি এই তথ্য জানেন' },
  },
  {
    id: 'tone',
    label: { en: 'Polite, warm tone', bn: 'ভদ্র ও আন্তরিক ভাষা' },
    detail: { en: 'Style instruction', bn: 'লেখার ধরনের নির্দেশ' },
  },
];

export function ContextDemo() {
  const { bi, pick } = useT();
  const [inDesk, setInDesk] = useState<string[]>(['hours']);
  const has = (id: string) => inDesk.includes(id);
  const toggle = (id: string) => setInDesk(has(id) ? inDesk.filter((x) => x !== id) : [...inDesk, id]);

  const replyEn = `${has('tone') ? 'Welcome! ' : ''}${
    has('year') ? 'Our office opened in 2014' : 'Our office opened in [2011? — guessing!]'
  }${has('hours') ? ' and is open 9 am – 5 pm.' : ' and is open [hours? — guessing!].'}`;

  const replyBn = `${has('tone') ? 'স্বাগতম! ' : ''}${
    has('year') ? 'আমাদের অফিস ২০১৪ সালে চালু হয়েছে' : 'আমাদের অফিস [২০১১? — অনুমান!] সালে চালু হয়েছে'
  }${has('hours') ? ' এবং সকাল ৯টা থেকে বিকাল ৫টা পর্যন্ত খোলা থাকে।' : ' এবং [সময়? — অনুমান!] খোলা থাকে।'}`;

  return (
    <div className="term-stage-grid">
      <Card
        title={bi('On the AI’s desk (this chat)', 'এআই-এর টেবিলে যা আছে (এই চ্যাট)')}
        aside={
          <button type="button" className="ab-reset-link" onClick={() => setInDesk([])}>
            {bi('New chat (clear)', 'নতুন চ্যাট (মুছুন)')}
          </button>
        }
        className="term-card"
      >
        <p className="muted">
          {bi(
            'Tap facts to put them in this chat — or take them off the desk.',
            'চ্যাটে দিতে তথ্যে চাপ দিন—অথবা সরিয়ে নিন।',
          )}
        </p>
        <div className="office-choices stack" role="group" aria-label={bi('Context facts', 'প্রেক্ষাপটের তথ্য')}>
          {CONTEXT_CHIPS.map((c) => (
            <button key={c.id} type="button" aria-pressed={has(c.id)} onClick={() => toggle(c.id)}>
              {has(c.id) ? '✓ ' : '+ '}
              {pick(c.label)}
            </button>
          ))}
        </div>
        <p className="term-note">
          {bi(
            'AI cannot read files on your computer unless you paste or attach them here.',
            'পেস্ট বা আপলোড না করলে এআই আপনার কম্পিউটারের ফাইল পড়তে পারে না।',
          )}
        </p>
      </Card>

      <Card title={bi('Question: “Tell visitors about our office”', 'প্রশ্ন: “দর্শনার্থীদের আমাদের অফিস সম্পর্কে বলো”')} className="term-card">
        <div className={`term-bubble ai ${has('hours') && has('year') ? 'ok' : 'warn'}`}>
          <small>{bi('AI writes using ONLY what is on its desk:', 'টেবিলে যা আছে শুধু তা থেকেই এআই লেখে:')}</small>
          <p className="term-big-reply">
            <Blanks text={bi(replyEn, replyBn)} />
          </p>
        </div>
        <p className="term-note">
          {inDesk.length === 0
            ? bi(
                'Empty desk! Starting a “New chat” clears context, so AI has to guess everything again.',
                'টেবিল খালি! “নতুন চ্যাট” খুললে আগের প্রেক্ষাপট মুছে যায়, তখন এআই আবার অনুমান করে।',
              )
            : has('hours') && has('year')
              ? bi(
                  'Both facts are in Context — zero guessing!',
                  'দুটি তথ্যই প্রেক্ষাপটে আছে—কোনো অনুমান নেই!',
                )
              : bi(
                  'Anything missing from the desk turns into a guess. Try adding “Opened in 2014”.',
                  'টেবিলে যা নেই তা এআই অনুমান করে। “চালু হয়েছে ২০১৪ সালে” যোগ করে দেখুন।',
                )}
        </p>
      </Card>
    </div>
  );
}

/* ---------- 5. Output: draft varies + reshape + verify ---------- */

type FormatId = 'email' | 'bullets' | 'table';

const EMAIL_VARIANTS: Bi[] = [
  {
    en: 'Dear team, please note that the lift will be closed on Thursday from 10 am to 2 pm for repairs. Kindly use the stairs.',
    bn: 'প্রিয় সহকর্মী, মেরামতের জন্য বৃহস্পতিবার সকাল ১০টা থেকে দুপুর ২টা পর্যন্ত লিফট বন্ধ থাকবে। অনুগ্রহ করে সিঁড়ি ব্যবহার করুন।',
  },
  {
    en: 'Hello everyone, lift maintenance is scheduled for Thursday (10 am–2 pm). The stairs will remain open during this period.',
    bn: 'সবাইকে শুভেচ্ছা, বৃহস্পতিবার (সকাল ১০টা–দুপুর ২টা) লিফট মেরামতের কাজ চলবে। এ সময়ে সিঁড়ি খোলা থাকবে।',
  },
];

export function OutputDemo() {
  const { bi, pick } = useT();
  const [fmt, setFmt] = useState<FormatId>('email');
  const [variant, setVariant] = useState(0);

  return (
    <div className="term-stage-grid">
      <Card title={bi('Shape the same facts', 'একই তথ্য ভিন্ন আকারে দেখুন')} className="term-card">
        <p className="muted">
          {bi(
            'Input facts: Lift closed · Thursday 10 am–2 pm · Repairs · Use stairs',
            'তথ্য: লিফট বন্ধ · বৃহস্পতিবার ১০টা–২টা · মেরামত · সিঁড়ি ব্যবহার করুন',
          )}
        </p>
        <div className="office-choices" role="group" aria-label={bi('Output format', 'আউটপুটের ধরন')}>
          {(
            [
              ['email', bi('Email', 'ইমেইল')],
              ['bullets', bi('Bullet list', 'বুলেট তালিকা')],
              ['table', bi('Table', 'টেবিল')],
            ] as [FormatId, string][]
          ).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={fmt === id} onClick={() => setFmt(id)}>
              {label}
            </button>
          ))}
        </div>

        <button type="button" className="btn ghost" onClick={() => setVariant((v) => v + 1)}>
          {bi('Ask AI again ↻', 'আবার জিজ্ঞেস করুন ↻')}
        </button>

        <p className="term-note">
          {bi(
            'Output is never identical word-for-word, and it is always a first draft — check dates, names, and numbers before sending.',
            'আউটপুট প্রতিবার হুবহু এক হয় না, এবং এটি সবসময় প্রথম খসড়া—পাঠানোর আগে তারিখ, নাম ও সংখ্যা যাচাই করুন।',
          )}
        </p>
      </Card>

      <div className="office-paper term-output-paper">
        <div className="ab-paper-head">
          <h3>{bi('AI Output (Draft)', 'এআই আউটপুট (খসড়া)')}</h3>
          <span className="term-check-tag">
            <Icon id="check" /> {bi('Check before sending', 'পাঠানোর আগে যাচাই')}
          </span>
        </div>

        {fmt === 'email' && (
          <p key={variant} className="office-pop">
            {pick(EMAIL_VARIANTS[variant % EMAIL_VARIANTS.length])}
          </p>
        )}
        {fmt === 'bullets' && (
          <ul className="office-list office-pop">
            <li>{bi('Closed: Office lift', 'বন্ধ: অফিসের লিফট')}</li>
            <li>{bi('When: Thursday, 10 am – 2 pm', 'কখন: বৃহস্পতিবার, সকাল ১০টা – দুপুর ২টা')}</li>
            <li>{bi('Reason: Scheduled repairs (please use stairs)', 'কারণ: মেরামত (সিঁড়ি ব্যবহার করুন)')}</li>
          </ul>
        )}
        {fmt === 'table' && (
          <div className="office-answer office-pop">
            <table>
              <tbody>
                <tr>
                  <th>{bi('Service', 'সেবা')}</th>
                  <td>{bi('Office lift', 'অফিসের লিফট')}</td>
                </tr>
                <tr>
                  <th>{bi('Closed', 'বন্ধ থাকবে')}</th>
                  <td>{bi('Thursday, 10 am – 2 pm', 'বৃহস্পতিবার, ১০টা – ২টা')}</td>
                </tr>
                <tr>
                  <th>{bi('Alternative', 'বিকল্প')}</th>
                  <td>{bi('Use the stairs', 'সিঁড়ি ব্যবহার করুন')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
