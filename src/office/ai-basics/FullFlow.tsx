import { useEffect, useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { useGuide } from '../guideContext';
import { splitIntoTokens } from './tokenize';

interface FlowPreset {
  id: string;
  label: Bi;
  prompt: Bi;
  contextNote: Bi;
  /** Top 3 next-word candidates shown during model processing. */
  candidates: { word: Bi; pct: number }[];
  /** Output chunks streamed back one by one. */
  outputChunks: Bi[];
  highlightFact: Bi;
}

const PRESETS: FlowPreset[] = [
  {
    id: 'notice',
    label: { en: 'Office notice', bn: 'অফিস নোটিশ' },
    prompt: {
      en: 'Write a short notice: lift closed Thursday 10–2 for repair.',
      bn: 'ছোট নোটিশ লেখো: বৃহস্পতিবার ১০–২টা মেরামতে লিফট বন্ধ।',
    },
    contextNote: { en: 'Chat history + your facts', bn: 'আগের চ্যাট + আপনার তথ্য' },
    candidates: [
      { word: { en: 'Notice:', bn: 'নোটিশ:' }, pct: 74 },
      { word: { en: 'Dear', bn: 'প্রিয়' }, pct: 18 },
      { word: { en: 'Please', bn: 'অনুগ্রহ' }, pct: 8 },
    ],
    outputChunks: [
      { en: 'Notice:', bn: 'নোটিশ:' },
      { en: 'The lift', bn: 'মেরামতের জন্য' },
      { en: 'will be closed', bn: 'বৃহস্পতিবার' },
      { en: 'Thursday 10 am–2 pm', bn: 'সকাল ১০টা–দুপুর ২টা' },
      { en: 'for repairs.', bn: 'লিফট বন্ধ থাকবে।' },
      { en: 'Please use the stairs.', bn: 'সিঁড়ি ব্যবহার করুন।' },
    ],
    highlightFact: { en: 'Thursday 10 am–2 pm', bn: 'বৃহস্পতিবার সকাল ১০টা–দুপুর ২টা' },
  },
  {
    id: 'reply',
    label: { en: 'Thank-you email', bn: 'ধন্যবাদ ইমেইল' },
    prompt: {
      en: 'Thank the team for finishing Monday’s stock count on time.',
      bn: 'সোমবারের মজুত গণনা সময়মতো শেষ করায় দলকে ধন্যবাদ লেখো।',
    },
    contextNote: { en: 'Polite office email style', bn: 'ভদ্র অফিস ইমেইলের ধরন' },
    candidates: [
      { word: { en: 'Thank', bn: 'ধন্যবাদ' }, pct: 68 },
      { word: { en: 'Dear', bn: 'প্রিয়' }, pct: 23 },
      { word: { en: 'Great', bn: 'চমৎকার' }, pct: 9 },
    ],
    outputChunks: [
      { en: 'Dear team,', bn: 'প্রিয় দল,' },
      { en: 'thank you', bn: 'সোমবারের' },
      { en: 'for finishing', bn: 'মজুত গণনা' },
      { en: 'Monday’s stock count', bn: 'সময়মতো' },
      { en: 'right on time.', bn: 'শেষ করার জন্য' },
      { en: 'We appreciate your work!', bn: 'আন্তরিক ধন্যবাদ!' },
    ],
    highlightFact: { en: 'Monday’s stock count', bn: 'সোমবারের মজুত গণনা' },
  },
  {
    id: 'translate',
    label: { en: 'Translate', bn: 'অনুবাদ' },
    prompt: {
      en: 'Translate to Bangla: Meeting moved to Room 4 at 3 pm.',
      bn: 'ইংরেজিতে অনুবাদ করো: সভা বিকাল ৩টায় কক্ষ ৪-এ সরানো হয়েছে।',
    },
    contextNote: { en: 'Keep room & time exact', bn: 'কক্ষ ও সময় হুবহু রাখো' },
    candidates: [
      { word: { en: 'সভা', bn: 'The meeting' }, pct: 79 },
      { word: { en: 'মিটিং', bn: 'Meeting' }, pct: 15 },
      { word: { en: 'আজকের', bn: 'Our meeting' }, pct: 6 },
    ],
    outputChunks: [
      { en: 'সভাটি', bn: 'The meeting' },
      { en: 'বিকাল ৩টায়', bn: 'has been moved' },
      { en: 'কক্ষ ৪-এ', bn: 'to Room 4' },
      { en: 'স্থানান্তর', bn: 'at 3 pm.' },
      { en: 'করা হয়েছে।', bn: 'Please join on time.' },
    ],
    highlightFact: { en: 'বিকাল ৩টায় · কক্ষ ৪-এ', bn: 'Room 4 · 3 pm' },
  },
];

interface StageMeta {
  id: 'prompt' | 'internet-out' | 'tokenize' | 'model' | 'internet-in' | 'output';
  short: Bi;
  title: Bi;
  detail: Bi;
  termId?: string;
  termLabel?: Bi;
}

const STAGES: StageMeta[] = [
  {
    id: 'prompt',
    short: { en: '1. Prompt', bn: '১. প্রম্পট' },
    title: { en: 'You type a prompt on your PC', bn: 'আপনার পিসিতে প্রম্পট লেখেন' },
    detail: {
      en: 'You type your request and facts into ChatGPT, Gemini, Copilot or Claude in your browser.',
      bn: 'আপনি ব্রাউজারে ChatGPT, Gemini, Copilot বা Claude-এ আপনার নির্দেশ ও তথ্য লেখেন।',
    },
    termId: 'prompt',
    termLabel: { en: 'Explore Prompt →', bn: 'প্রম্পট দেখুন →' },
  },
  {
    id: 'internet-out',
    short: { en: '2. Internet', bn: '২. ইন্টারনেট' },
    title: { en: 'Sent securely over the internet', bn: 'ইন্টারনেট দিয়ে সার্ভারে যায়' },
    detail: {
      en: 'Your text travels encrypted (HTTPS) from your PC to the AI company’s cloud server — never include NIDs, passwords or bank details.',
      bn: 'আপনার লেখা এনক্রিপ্ট (HTTPS) হয়ে এআই কোম্পানির ক্লাউড সার্ভারে যায়—তাই এনআইডি, পাসওয়ার্ড বা ব্যাংক তথ্য দেবেন না।',
    },
  },
  {
    id: 'tokenize',
    short: { en: '3. Tokens', bn: '৩. টোকেন' },
    title: { en: 'Server splits text into tokens & IDs', bn: 'সার্ভার লেখাকে টোকেন ও সংখ্যায় ভাঙে' },
    detail: {
      en: 'Computers only calculate with numbers. A tokenizer splits your prompt into small chunks (tokens) and assigns each a number ID.',
      bn: 'কম্পিউটার শুধু সংখ্যা বোঝে। টোকেনাইজার আপনার লেখাকে ছোট টুকরায় (টোকেন) ভেঙে প্রতিটি টুকরাকে একটি নম্বর দেয়।',
    },
    termId: 'token',
    termLabel: { en: 'Try Tokenizer →', bn: 'টোকেনাইজার দেখুন →' },
  },
  {
    id: 'model',
    short: { en: '4. Model', bn: '৪. মডেল' },
    title: { en: 'Model reads Context & predicts next token', bn: 'মডেল প্রেক্ষাপট পড়ে পরের শব্দ অনুমান করে' },
    detail: {
      en: 'Inside the data center, the AI model reads all tokens in the Context window and calculates which next word is most likely — one chunk at a time.',
      bn: 'ডেটা সেন্টারে এআই মডেল প্রেক্ষাপটের সব টোকেন পড়ে সবচেয়ে সম্ভাব্য পরের শব্দটি বেছে নেয়—একটি একটি করে।',
    },
    termId: 'model',
    termLabel: { en: 'Explore Model →', bn: 'মডেল দেখুন →' },
  },
  {
    id: 'internet-in',
    short: { en: '5. Stream back', bn: '৫. ফিরে আসা' },
    title: { en: 'Answer tokens stream back via internet', bn: 'উত্তরের টোকেন ইন্টারনেটে ফিরে আসে' },
    detail: {
      en: 'Each generated token is turned back into readable words and streamed immediately over the internet back to your browser.',
      bn: 'তৈরি হওয়া প্রতিটি টোকেন আবার মানুষের ভাষায় রূপান্তর হয়ে সাথে সাথে ইন্টারনেট দিয়ে আপনার ব্রাউজারে ফিরে আসে।',
    },
    termId: 'context',
    termLabel: { en: 'Explore Context →', bn: 'প্রেক্ষাপট দেখুন →' },
  },
  {
    id: 'output',
    short: { en: '6. Your PC', bn: '৬. আপনার পিসি' },
    title: { en: 'Output appears on your PC — you check it', bn: 'আপনার পিসিতে আউটপুট আসে — আপনি যাচাই করেন' },
    detail: {
      en: 'The finished draft appears on your screen. Always verify names, dates and numbers before copying or sending!',
      bn: 'সম্পূর্ণ খসড়াটি আপনার পর্দায় দেখা যায়। কপি বা পাঠানোর আগে সবসময় নাম, তারিখ ও সংখ্যা যাচাই করুন!',
    },
    termId: 'output',
    termLabel: { en: 'Explore Output →', bn: 'আউটপুট দেখুন →' },
  },
];

/** Stable small mock token ID for visual realism (deterministic per token string). */
function tokenId(tok: string): number {
  let h = 107;
  for (let i = 0; i < tok.length; i++) h = (h * 31 + tok.charCodeAt(i)) % 8999;
  return 1000 + h;
}

export function FullFlow() {
  const { bi, pick, num } = useT();
  const { openTerm } = useGuide();
  const [preset, setPreset] = useState(PRESETS[0]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slow, setSlow] = useState(false);
  const [streamCount, setStreamCount] = useState(0);

  // Auto-advance through the 6 stages when playing.
  useEffect(() => {
    if (!playing) return;
    const ms = slow ? 3600 : 2200;
    const timer = window.setInterval(() => {
      setStep((s) => (s + 1) % STAGES.length);
    }, ms);
    return () => window.clearInterval(timer);
  }, [playing, slow]);

  // Animate word-by-word streaming whenever step enters 4 (Stream back) or 5 (Your PC).
  useEffect(() => {
    if (step < 4) return;
    if (step === 5) return;
    const total = preset.outputChunks.length;
    const resetTimer = window.setTimeout(() => setStreamCount(1), 0);
    const id = window.setInterval(() => {
      setStreamCount((c) => (c < total ? c + 1 : total));
    }, slow ? 420 : 250);
    return () => {
      window.clearTimeout(resetTimer);
      window.clearInterval(id);
    };
  }, [step, preset, slow]);

  const current = STAGES[step];
  const promptText = pick(preset.prompt);
  const tokens = splitIntoTokens(promptText);
  const visibleChunks =
    step === 5
      ? preset.outputChunks
      : step === 4
        ? preset.outputChunks.slice(0, Math.max(1, streamCount))
        : [];

  const go = (nextStep: number) => {
    setPlaying(false);
    setStep((nextStep + STAGES.length) % STAGES.length);
  };

  // Visual state helpers for the SVG architecture diagram
  const pcActive = step === 0 || step === 5;
  const netOutActive = step === 1;
  const tokActive = step === 2;
  const modelActive = step === 3;
  const netInActive = step === 4;
  const serverActive = step === 2 || step === 3;

  return (
    <div className="flow-studio">
      {/* Top toolbar: sample prompt selector + playback controls */}
      <div className="flow-bar">
        <div className="flow-presets" role="group" aria-label={bi('Example prompt', 'উদাহরণ প্রম্পট')}>
          <span className="flow-bar-label">{bi('Example:', 'উদাহরণ:')}</span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={preset.id === p.id}
              onClick={() => {
                setPreset(p);
                setStep(0);
                setPlaying(true);
              }}
            >
              {pick(p.label)}
            </button>
          ))}
        </div>

        <div className="flow-controls" role="group" aria-label={bi('Animation controls', 'অ্যানিমেশন নিয়ন্ত্রণ')}>
          <button
            type="button"
            className="btn"
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? bi('⏸ Pause', '⏸ থামান') : bi('▶ Play', '▶ চালান')}
          </button>
          <button
            type="button"
            className="btn ghost"
            aria-label={bi('Previous stage', 'আগের ধাপ')}
            onClick={() => go(step - 1)}
          >
            ←
          </button>
          <button
            type="button"
            className="btn ghost"
            aria-label={bi('Next stage', 'পরের ধাপ')}
            onClick={() => go(step + 1)}
          >
            →
          </button>
          <button
            type="button"
            className="btn ghost"
            aria-pressed={slow}
            onClick={() => setSlow((s) => !s)}
          >
            {slow ? bi('Slow', 'ধীর') : bi('1×', '১×')}
          </button>
        </div>
      </div>

      {/* Main animated pipeline SVG */}
      <div className="flow-canvas">
        <svg
          className="flow-svg"
          viewBox="0 0 920 265"
          role="img"
          aria-label={bi(
            'Animated diagram from Your PC through the Internet to Tokenization and AI Model and back to Your PC',
            'আপনার পিসি থেকে ইন্টারনেট হয়ে টোকেনাইজার ও এআই মডেল এবং আবার আপনার পিসিতে ফেরার অ্যানিমেটেড চিত্র',
          )}
        >
          <defs>
            <marker id="flow-arr-accent" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1 1.5L8.5 5L1 8.5z" fill="var(--accent)" />
            </marker>
            <marker id="flow-arr-muted" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1 1.5L8.5 5L1 8.5z" fill="var(--line-strong)" />
            </marker>
            <marker id="flow-arr-ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1 1.5L8.5 5L1 8.5z" fill="var(--ok)" />
            </marker>
          </defs>

          {/* Cloud Server enclosure */}
          <rect
            x="412"
            y="14"
            width="494"
            height="236"
            rx="16"
            className={`flow-cloud-box ${serverActive ? 'active' : ''}`}
          />
          <text x="428" y="36" className="flow-zone-label">
            {bi('AI CLOUD DATA CENTER', 'এআই ক্লাউড ডেটা সেন্টার')}
          </text>

          {/* Top request path: PC -> Internet -> Tokenizer */}
          <path
            d="M196 92 L264 92"
            className={`flow-wire ${netOutActive ? 'active' : ''}`}
            markerEnd={netOutActive ? 'url(#flow-arr-accent)' : 'url(#flow-arr-muted)'}
          />
          <path
            d="M366 92 L430 92"
            className={`flow-wire ${netOutActive ? 'active' : ''}`}
            markerEnd={netOutActive ? 'url(#flow-arr-accent)' : 'url(#flow-arr-muted)'}
          />

          {/* Server internal path: Tokenizer -> Model */}
          <path
            d="M640 120 L682 120"
            className={`flow-wire ${tokActive || modelActive ? 'active' : ''}`}
            markerEnd={tokActive || modelActive ? 'url(#flow-arr-accent)' : 'url(#flow-arr-muted)'}
          />

          {/* Bottom return path: Model -> Internet -> PC */}
          <path
            d="M786 202 L786 226 Q786 236 776 236 L315 236 L315 162"
            className={`flow-wire return ${netInActive ? 'active' : ''}`}
            markerEnd={netInActive ? 'url(#flow-arr-ok)' : 'url(#flow-arr-muted)'}
          />
          <path
            d="M264 148 L196 148"
            className={`flow-wire return ${netInActive ? 'active' : ''}`}
            markerEnd={netInActive ? 'url(#flow-arr-ok)' : 'url(#flow-arr-muted)'}
          />

          {/* Moving encrypted packet: Request (Step 2) */}
          {netOutActive && (
            <g className="flow-packet-out">
              <rect x="0" y="-13" width="54" height="24" rx="12" fill="var(--accent)" />
              <text x="27" y="3" textAnchor="middle" fill="var(--on-strong)" fontSize="11" fontWeight="700">
                HTTPS
              </text>
            </g>
          )}

          {/* Moving token stream packets: Response (Step 5) */}
          {netInActive && (
            <>
              <circle r="6" className="flow-stream-dot d1" />
              <circle r="6" className="flow-stream-dot d2" />
              <circle r="6" className="flow-stream-dot d3" />
            </>
          )}

          {/* NODE 1 & 6: User PC */}
          <g
            className={`flow-node ${pcActive ? 'active' : ''} ${step === 5 ? 'done' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={bi('Your PC (Prompt and Output)', 'আপনার পিসি (প্রম্পট ও আউটপুট)')}
            onClick={() => go(step === 0 ? 5 : 0)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go(step === 0 ? 5 : 0)}
          >
            <rect x="14" y="32" width="182" height="196" rx="14" className="flow-card-bg" />
            <text x="105" y="55" textAnchor="middle" className="flow-node-title">
              {bi('Your PC', 'আপনার পিসি')}
            </text>
            {/* Laptop illustration */}
            <rect x="34" y="68" width="142" height="92" rx="8" className="flow-screen" />
            <path d="M22 162 L188 162 L180 174 L30 174 Z" fill="var(--line-strong)" />

            {/* Prompt bubble on screen */}
            <rect
              x="44"
              y="78"
              width="96"
              height="24"
              rx="6"
              className={`flow-mini-bubble ${step === 0 ? 'lit' : ''}`}
            />
            <text x="52" y="94" className="flow-mini-txt">
              {bi('Prompt…', 'প্রম্পট…')}
            </text>

            {/* AI Output bubble on screen */}
            <rect
              x="66"
              y="112"
              width="100"
              height="38"
              rx="6"
              className={`flow-mini-out ${step >= 4 ? 'lit' : ''}`}
            />
            <text x="74" y="128" className="flow-mini-txt">
              {step === 5 ? bi('Draft ready ✓', 'খসড়া তৈরি ✓') : step === 4 ? bi('Streaming…', 'আসছে…') : bi('Waiting…', 'অপেক্ষায়…')}
            </text>
            <line x1="74" y1="139" x2={step >= 4 ? '152' : '112'} y2="139" className="flow-mini-line" />

            <text x="105" y="198" textAnchor="middle" className="flow-node-sub">
              {step === 5 ? bi('6. Check & use ✓', '৬. যাচাই ও ব্যবহার ✓') : bi('1. Type prompt', '১. প্রম্পট লিখুন')}
            </text>
            <text x="105" y="216" textAnchor="middle" className="flow-node-muted">
              {bi('Browser / App', 'ব্রাউজার / অ্যাপ')}
            </text>
          </g>

          {/* NODE 2 & 5: Internet */}
          <g
            className={`flow-node ${netOutActive || netInActive ? 'active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={bi('Internet connection', 'ইন্টারনেট সংযোগ')}
            onClick={() => go(netOutActive ? 4 : 1)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go(netOutActive ? 4 : 1)}
          >
            <rect x="266" y="64" width="98" height="106" rx="14" className="flow-card-bg" />
            {/* Globe icon */}
            <g transform="translate(315 104)" fill="none" stroke="var(--accent)" strokeWidth="2">
              <circle r="21" fill="var(--accent-soft)" />
              <ellipse rx="10" ry="21" />
              <line x1="-21" y1="0" x2="21" y2="0" />
              <path d="M-17 -10 Q0 -5 17 -10M-17 10 Q0 5 17 10" />
            </g>
            <text x="315" y="144" textAnchor="middle" className="flow-node-title sm">
              {bi('Internet', 'ইন্টারনেট')}
            </text>
            <text x="315" y="160" textAnchor="middle" className="flow-node-muted">
              {netInActive ? bi('Streaming ←', 'ফিরছে ←') : bi('HTTPS →', 'HTTPS →')}
            </text>
          </g>

          {/* NODE 3: Tokenizer */}
          <g
            className={`flow-node ${tokActive ? 'active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={bi('Tokenizer', 'টোকেনাইজার')}
            onClick={() => go(2)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go(2)}
          >
            <rect x="434" y="48" width="204" height="148" rx="14" className="flow-card-bg" />
            <text x="536" y="72" textAnchor="middle" className="flow-node-title">
              {bi('3. Tokenization', '৩. টোকেনাইজেশন')}
            </text>
            <text x="536" y="90" textAnchor="middle" className="flow-node-muted">
              {bi('Text → Chunks → Numbers', 'লেখা → টুকরা → সংখ্যা')}
            </text>

            {/* Visual colored token tiles inside SVG */}
            <g transform="translate(448 104)">
              <rect x="0" y="0" width="54" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--line-strong)" />
              <text x="27" y="18" textAnchor="middle" className="flow-tok-svg">
                {tokens[0]?.slice(0, 6) ?? 'Lift'}
              </text>
              <rect x="60" y="0" width="56" height="28" rx="6" fill="var(--congested)" stroke="var(--line-strong)" />
              <text x="88" y="18" textAnchor="middle" className="flow-tok-svg">
                {tokens[1]?.slice(0, 6) ?? 'closed'}
              </text>
              <rect x="122" y="0" width="54" height="28" rx="6" fill="var(--no-soft)" stroke="var(--line-strong)" />
              <text x="149" y="18" textAnchor="middle" className="flow-tok-svg">
                {tokens[2]?.slice(0, 6) ?? 'Thu'}
              </text>

              {/* Arrow down to numeric IDs */}
              <text x="88" y="45" textAnchor="middle" className="flow-node-muted">
                ↓ IDs
              </text>
              <rect x="0" y="52" width="176" height="24" rx="6" fill="var(--paper-2)" />
              <text x="88" y="68" textAnchor="middle" className="flow-id-svg">
                [{tokens.slice(0, 3).map(tokenId).join(', ')}, …]
              </text>
            </g>
          </g>

          {/* NODE 4: Context + AI Model */}
          <g
            className={`flow-node ${modelActive ? 'active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={bi('AI Model and Context processing', 'এআই মডেল ও প্রেক্ষাপট প্রসেসিং')}
            onClick={() => go(3)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go(3)}
          >
            <rect x="686" y="48" width="204" height="154" rx="14" className="flow-card-bg" />
            <text x="788" y="72" textAnchor="middle" className="flow-node-title">
              {bi('4. AI Model', '৪. এআই মডেল')}
            </text>
            <text x="788" y="90" textAnchor="middle" className="flow-node-muted">
              {bi('Context + Next-word prediction', 'প্রেক্ষাপট + পরের শব্দ অনুমান')}
            </text>

            {/* Neural layers visual */}
            <g transform="translate(706 104)" className={modelActive ? 'flow-nn-pulse' : ''}>
              {/* Connections */}
              <g stroke="var(--line-strong)" strokeWidth="1.5" opacity="0.8">
                <line x1="16" y1="12" x2="78" y2="8" />
                <line x1="16" y1="12" x2="78" y2="34" />
                <line x1="16" y1="36" x2="78" y2="8" />
                <line x1="16" y1="36" x2="78" y2="34" />
                <line x1="16" y1="36" x2="78" y2="60" />
                <line x1="16" y1="60" x2="78" y2="34" />
                <line x1="16" y1="60" x2="78" y2="60" />
                <line x1="78" y1="8" x2="146" y2="22" />
                <line x1="78" y1="34" x2="146" y2="22" />
                <line x1="78" y1="34" x2="146" y2="48" />
                <line x1="78" y1="60" x2="146" y2="48" />
              </g>
              {/* Input layer nodes */}
              <circle cx="16" cy="12" r="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
              <circle cx="16" cy="36" r="7" fill="var(--congested)" stroke="var(--ink)" strokeWidth="1.5" />
              <circle cx="16" cy="60" r="7" fill="var(--no-soft)" stroke="var(--ink)" strokeWidth="1.5" />
              {/* Hidden layer nodes */}
              <circle cx="78" cy="8" r="8" fill="var(--accent)" className="nn-h1" />
              <circle cx="78" cy="34" r="8" fill="var(--f-nn)" className="nn-h2" />
              <circle cx="78" cy="60" r="8" fill="var(--accent)" className="nn-h3" />
              {/* Output prediction nodes */}
              <circle cx="146" cy="22" r="9" fill="var(--ok)" />
              <circle cx="146" cy="48" r="6" fill="var(--paper-2)" stroke="var(--line-strong)" strokeWidth="1.5" />
            </g>

            <text x="788" y="191" textAnchor="middle" className="flow-node-sub">
              {bi('Picks 1 token at a time', 'একবারে ১টি টোকেন বাছে')}
            </text>
          </g>
        </svg>
      </div>

      {/* Stepper pills */}
      <div className="flow-steps" role="group" aria-label={bi('Process stages', 'প্রক্রিয়ার ধাপসমূহ')}>
        {STAGES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            aria-pressed={idx === step}
            className={idx < step ? 'passed' : undefined}
            onClick={() => go(idx)}
          >
            {pick(st.short)}
          </button>
        ))}
      </div>

      {/* Bottom synchronized live inspector */}
      <div className="flow-inspector" aria-live="polite">
        <div className="flow-explain">
          <div className="flow-explain-head">
            <b>{pick(current.title)}</b>
            {current.termId && current.termLabel && (
              <button
                type="button"
                className="ab-term-chip"
                onClick={() => openTerm(current.termId!)}
              >
                {pick(current.termLabel)}
              </button>
            )}
          </div>
          <p>{pick(current.detail)}</p>
        </div>

        <div className="flow-live">
          {step === 0 && (
            <div className="flow-live-box office-pop">
              <small>{bi('Typed on your PC', 'আপনার পিসিতে লেখা')}</small>
              <p className="flow-quote">{promptText}</p>
            </div>
          )}

          {step === 1 && (
            <div className="flow-live-box warn office-pop">
              <small>{bi('Encrypted packet in transit (HTTPS)', 'এনক্রিপ্ট হয়ে ইন্টারনেটে যাচ্ছে')}</small>
              <p className="flow-transit">
                <span>{bi('Your PC', 'আপনার পিসি')}</span>
                <span className="flow-pill-lock">🔒 HTTPS</span>
                <span>{bi('AI Cloud Server', 'এআই সার্ভার')}</span>
              </p>
              <small className="muted">
                {bi('Safe rule: keep private IDs & bank details out.', 'সতর্কতা: ব্যক্তিগত আইডি ও ব্যাংক তথ্য দেবেন না।')}
              </small>
            </div>
          )}

          {step === 2 && (
            <div className="flow-live-box office-pop">
              <small>
                {num(tokens.length)} {bi('tokens created from your prompt:', 'টি টোকেন তৈরি হয়েছে:')}
              </small>
              <div className="flow-tok-strip">
                {tokens.slice(0, 9).map((tok, i) => (
                  <span key={`${tok}-${i}`} className={`flow-tok-pill t${i % 4}`}>
                    <b>{tok}</b>
                    <em>{tokenId(tok)}</em>
                  </span>
                ))}
                {tokens.length > 9 && <span className="muted">+{num(tokens.length - 9)}</span>}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flow-live-box office-pop">
              <small>
                {bi('Context:', 'প্রেক্ষাপট:')} {pick(preset.contextNote)} ·{' '}
                {bi('Next-word odds:', 'পরের শব্দের সম্ভাবনা:')}
              </small>
              <div className="flow-probs">
                {preset.candidates.map((c, idx) => (
                  <div key={c.word.en} className={idx === 0 ? 'top' : undefined}>
                    <span>{pick(c.word)}</span>
                    <div className="term-bar">
                      <i style={{ width: `${c.pct}%` }} />
                    </div>
                    <b className="mono">{num(c.pct)}%</b>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flow-live-box ok office-pop">
              <small>{bi('Streaming tokens back to your PC…', 'টোকেনগুলো আপনার পিসিতে ফিরছে…')}</small>
              <p className="flow-stream-text">
                {visibleChunks.map((chunk, i) => (
                  <span key={i} className="flow-chunk office-pop">
                    {pick(chunk)}{' '}
                  </span>
                ))}
                <span className="flow-cursor" aria-hidden="true" />
              </p>
            </div>
          )}

          {step === 5 && (
            <div className="flow-live-box ok office-pop">
              <div className="flow-check-row">
                <small>{bi('On your PC screen (Draft)', 'আপনার পিসির পর্দায় (খসড়া)')}</small>
                <span className="term-check-tag">
                  ✓ {bi('Verify:', 'যাচাই করুন:')} {pick(preset.highlightFact)}
                </span>
              </div>
              <p className="flow-quote">{preset.outputChunks.map((c) => pick(c)).join(' ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
