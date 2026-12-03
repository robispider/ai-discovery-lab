import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Face, type Look, type Mood } from '../art';
import { Choices, CopyPrompt, Recall } from '../kit';
import './letters.css';

/* ---------- 1. One customer, three replies ---------- */
const REPLIES: { id: string; name: Bi; mood: Mood; says: Bi; why: Bi }[] = [
  {
    id: 'blame',
    name: { en: '“It is not our fault. Read the rules.”', bn: '“এটা আমাদের দোষ নয়। নিয়ম পড়ুন।”' },
    mood: 'angry',
    says: { en: 'I will never order from you again!', bn: 'আপনাদের থেকে আর কখনো কিনব না!' },
    why: { en: 'Blame makes it worse.', bn: 'দোষ দিলে রাগ বাড়ে।' },
  },
  {
    id: 'noted',
    name: { en: '“Your complaint is noted.”', bn: '“আপনার অভিযোগ গৃহীত হলো।”' },
    mood: 'flat',
    says: { en: 'Noted? And then what?', bn: 'গৃহীত হলো? তারপর?' },
    why: { en: 'It is polite, but it does not help.', bn: 'ভদ্র, কিন্তু কোনো সমাধান নেই।' },
  },
  {
    id: 'sorry',
    name: {
      en: '“We are sorry about the delay. Could you share your order number so we can check its status?”',
      bn: '“দেরির জন্য আমরা দুঃখিত। অর্ডারের অবস্থা দেখে জানাতে আপনার অর্ডার নম্বরটি দেবেন কি?”',
    },
    mood: 'happy',
    says: { en: 'Thank you for telling me.', bn: 'জানানোর জন্য ধন্যবাদ।' },
    why: {
      en: 'An apology and a next step the office can take.',
      bn: 'দুঃখপ্রকাশ এবং অফিসের পক্ষে নেওয়া সম্ভব এমন একটি পদক্ষেপ।',
    },
  },
];

export function AngryCustomer() {
  const { bi, pick } = useT();
  const [reply, setReply] = useState<(typeof REPLIES)[number]>();
  return (
    <>
      <Card title={bi('A customer writes', 'একজন গ্রাহক লিখেছেন')} className="le-customer">
        <p className="office-say office-big" role="status">
          {reply
            ? pick(reply.says)
            : bi('Ten days! Where is my order?!', 'দশ দিন হয়ে গেল! আমার অর্ডার কোথায়?!')}
        </p>
        <Face look="long" mood={reply?.mood ?? 'angry'} color="var(--c4)" />
      </Card>
      <Card title={bi('Send a reply', 'একটি উত্তর পাঠান')} className="le-replies">
        <Choices look="stack" label={bi('Replies', 'উত্তর')} items={REPLIES} value={reply} onPick={setReply} />
        {reply && <p className="office-big office-pop">{pick(reply.why)}</p>}
      </Card>
    </>
  );
}

/* ---------- 2. One fact, three readers ---------- */
interface Reader {
  id: string;
  name: Bi;
  look: Look;
  color: string;
  hello: Bi;
  /** Before and after the fact, which is the same for everyone. */
  news: [Bi, Bi];
  more: Bi;
  bye: Bi;
}

const FACT: Bi = { en: 'Thursday at 11 am', bn: 'বৃহস্পতিবার সকাল ১১টায়' };

const READERS: Reader[] = [
  {
    id: 'colleague',
    name: { en: 'Colleague', bn: 'সহকর্মী' },
    look: 'short',
    color: 'var(--c1)',
    hello: { en: 'Hi Rahim,', bn: 'রহিম ভাই,' },
    news: [
      { en: 'Our meeting is now on ', bn: 'আমাদের মিটিং এখন ' },
      { en: '.', bn: '।' },
    ],
    more: { en: 'Same room as before. Could you tell the others?', bn: 'রুম আগেরটাই। বাকিদের একটু জানাবেন?' },
    bye: { en: 'Thanks!', bn: 'ধন্যবাদ!' },
  },
  {
    id: 'director',
    name: { en: 'Director', bn: 'পরিচালক' },
    look: 'glasses',
    color: 'var(--c3)',
    hello: { en: 'Dear Director,', bn: 'মাননীয় পরিচালক,' },
    news: [
      { en: 'The meeting has been moved to ', bn: 'সভাটি ' },
      { en: '.', bn: ' অনুষ্ঠিত হবে।' },
    ],
    more: {
      en: 'The meeting room was not free on Tuesday. I apologise for the change.',
      bn: 'মঙ্গলবার সভাকক্ষ খালি ছিল না। পরিবর্তনের জন্য আমি দুঃখিত।',
    },
    bye: { en: 'Yours faithfully,', bn: 'বিনীত,' },
  },
  {
    id: 'customer',
    name: { en: 'Customer', bn: 'গ্রাহক' },
    look: 'long',
    color: 'var(--c4)',
    hello: { en: 'Dear customer,', bn: 'প্রিয় গ্রাহক,' },
    news: [
      { en: 'Your meeting with us is now on ', bn: 'আপনার সঙ্গে আমাদের সাক্ষাৎ এখন ' },
      { en: '.', bn: '।' },
    ],
    more: {
      en: 'We are sorry for the change. If this time does not suit you, please call us.',
      bn: 'পরিবর্তনের জন্য আমরা দুঃখিত। সময়টি সুবিধাজনক না হলে আমাদের ফোন করুন।',
    },
    bye: { en: 'Kind regards,', bn: 'শুভেচ্ছান্তে,' },
  },
];

const SIZES: Bi[] = [
  { en: 'One line', bn: 'এক লাইন' },
  { en: 'Short', bn: 'ছোট' },
  { en: 'Full', bn: 'পূর্ণ' },
];

function Faces({ value, onPick }: { value: Reader; onPick: (r: Reader) => void }) {
  const { bi, pick } = useT();
  return (
    <div className="le-faces" role="group" aria-label={bi('Reader', 'পাঠক')}>
      {READERS.map((r) => (
        <button key={r.id} type="button" aria-pressed={r.id === value.id} onClick={() => onPick(r)}>
          <Face look={r.look} color={r.color} />
          {pick(r.name)}
        </button>
      ))}
    </div>
  );
}

export function ThreeReaders() {
  const { bi, pick } = useT();
  const [reader, setReader] = useState(READERS[0]);
  const [size, setSize] = useState(1);
  return (
    <>
      <Card title={bi('Who will read it?', 'কে পড়বেন?')}>
        <Faces value={reader} onPick={setReader} />
        <label className="le-size">
          <b>
            {bi('Length', 'দৈর্ঘ্য')}: {pick(SIZES[size])}
          </b>
          <input
            type="range"
            min={0}
            max={2}
            value={size}
            aria-valuetext={pick(SIZES[size])}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>
        <p>
          {bi('The fact stays the same. The words around it change.', 'তথ্য একই থাকে। চারপাশের ভাষা বদলায়।')}
        </p>
      </Card>
      <div className="office-paper le-letter" key={reader.id} style={{ borderTopColor: reader.color }}>
        {size > 0 && <p>{pick(reader.hello)}</p>}
        <p>
          {pick(reader.news[0])}
          <mark>{pick(FACT)}</mark>
          {pick(reader.news[1])}
        </p>
        {size > 1 && <p className="office-pop">{pick(reader.more)}</p>}
        {size > 0 && <p>{pick(reader.bye)}</p>}
      </div>
    </>
  );
}

/* ---------- 3. Put a letter in order ---------- */
const PARTS: { label: Bi; text: Bi }[] = [
  {
    label: { en: 'Subject', bn: 'বিষয়' },
    text: { en: 'New address needed', bn: 'নতুন ঠিকানা প্রয়োজন' },
  },
  { label: { en: 'Greeting', bn: 'সম্বোধন' }, text: { en: 'Dear colleagues,', bn: 'প্রিয় সহকর্মীবৃন্দ,' } },
  {
    label: { en: 'Reason', bn: 'কারণ' },
    text: { en: 'Many addresses in the staff list are old.', bn: 'কর্মী তালিকার অনেক ঠিকানা পুরোনো।' },
  },
  {
    label: { en: 'Request', bn: 'অনুরোধ' },
    text: { en: 'So please send us yours by 15 May.', bn: 'তাই ১৫ মের মধ্যে আপনার ঠিকানা পাঠান।' },
  },
  {
    label: { en: 'Closing', bn: 'সমাপ্তি' },
    text: { en: 'Thank you, HR Office', bn: 'ধন্যবাদান্তে, মানবসম্পদ শাখা' },
  },
];
const SHUFFLED = [3, 1, 4, 0, 2];

export function BuildLetter() {
  const { bi, pick } = useT();
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState<number>();
  const done = placed === PARTS.length;
  return (
    <Card className="le-build">
      <div className="office-split">
        <div className="le-pieces" role="group" aria-label={bi('Pieces of the letter', 'চিঠির টুকরো')}>
          {SHUFFLED.map((i) => (
            <button
              key={i}
              type="button"
              disabled={i < placed}
              className={wrong === i ? 'wrong' : undefined}
              onClick={() => {
                setWrong(i === placed ? undefined : i);
                if (i === placed) setPlaced(placed + 1);
              }}
            >
              {pick(PARTS[i].text)}
            </button>
          ))}
          <p role="status">
            {done ? (
              <b>{bi('Ready to send!', 'পাঠানোর জন্য তৈরি!')}</b>
            ) : wrong === undefined ? (
              bi('Which piece comes next?', 'এরপর কোন টুকরো?')
            ) : (
              bi(
                `Not yet. Look for the ${pick(PARTS[placed].label).toLowerCase()}.`,
                `এখন নয়। “${pick(PARTS[placed].label)}” খুঁজুন।`,
              )
            )}
          </p>
        </div>
        <ol className="office-paper le-slots">
          {PARTS.map((part, i) => (
            <li key={part.label.en}>
              <small>{pick(part.label)}</small>
              {i < placed ? <span className="office-pop">{pick(part.text)}</span> : <i />}
            </li>
          ))}
        </ol>
      </div>
      {placed > 0 && (
        <button type="button" className="btn ghost" onClick={() => setPlaced(0)}>
          {bi('Start again', 'আবার শুরু')}
        </button>
      )}
    </Card>
  );
}

/* ---------- 4. Your own letter ---------- */
const KINDS = [
  {
    id: 'notice',
    icon: 'notice' as const,
    name: { en: 'Notice', bn: 'নোটিশ' },
    ask: { en: 'a notice', bn: 'একটি নোটিশ' },
    facts: {
      en: 'Lift closed on Thursday\nRepair work, all day\nUse the stairs',
      bn: 'বৃহস্পতিবার লিফট বন্ধ\nসারা দিন মেরামত\nসিঁড়ি ব্যবহার করুন',
    },
  },
  {
    id: 'reply',
    icon: 'reply' as const,
    name: { en: 'Reply', bn: 'উত্তর' },
    ask: { en: 'a reply to a complaint', bn: 'একটি অভিযোগের উত্তর' },
    facts: {
      en: 'Complaint: nobody answered the phone\nWe were short of staff\nNow open until 6 pm',
      bn: 'অভিযোগ: কেউ ফোন ধরেনি\nলোকবল কম ছিল\nএখন সন্ধ্যা ৬টা পর্যন্ত খোলা',
    },
  },
  {
    id: 'request',
    icon: 'ask' as const,
    name: { en: 'Request', bn: 'অনুরোধ' },
    ask: { en: 'a request', bn: 'একটি অনুরোধপত্র' },
    facts: {
      en: 'Need two new printers\nOld ones break every week\nNeeded before June',
      bn: 'দুটি নতুন প্রিন্টার দরকার\nপুরোনোগুলো প্রতি সপ্তাহে নষ্ট হয়\nজুনের আগে দরকার',
    },
  },
  {
    id: 'invite',
    icon: 'invite' as const,
    name: { en: 'Invitation', bn: 'আমন্ত্রণ' },
    ask: { en: 'an invitation', bn: 'একটি আমন্ত্রণপত্র' },
    facts: {
      en: 'Staff lunch\nSunday 7 June, 1 pm\nHall 2\nReply by Thursday',
      bn: 'কর্মীদের মধ্যাহ্নভোজ\nরবিবার ৭ জুন, দুপুর ১টা\nহল ২\nবৃহস্পতিবারের মধ্যে জানান',
    },
  },
];

const READER_IN_PROMPT: Record<string, Bi> = {
  colleague: { en: 'for a colleague, in a friendly tone', bn: 'সহকর্মীর জন্য, আন্তরিক ভাষায়' },
  director: { en: 'for my director, in a formal tone', bn: 'আমার পরিচালকের জন্য, আনুষ্ঠানিক ভাষায়' },
  customer: { en: 'for a customer, in a polite and simple tone', bn: 'গ্রাহকের জন্য, ভদ্র ও সহজ ভাষায়' },
};

export function LetterMaker() {
  const { bi, pick } = useT();
  const [kind, setKind] = useState(KINDS[0]);
  const [reader, setReader] = useState(READERS[2]);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const facts = typed[kind.id] ?? pick(kind.facts);
  const who = pick(READER_IN_PROMPT[reader.id]);
  const prompt = facts.trim()
    ? bi(
        `Write ${kind.ask.en} ${who}. Use only these facts:\n${facts.trim()}\nUse under 100 words. If a fact is missing, leave a [blank].`,
        `${who} ${kind.ask.bn} লেখো। শুধু এই তথ্যগুলো ব্যবহার করো:\n${facts.trim()}\n১০০ শব্দের মধ্যে লেখো। কোনো তথ্য না থাকলে [ফাঁকা] রাখো।`,
      )
    : '';
  return (
    <>
      <Card>
        <div className="le-pick">
          <Choices label={bi('Kind of letter', 'চিঠির ধরন')} items={KINDS} value={kind} onPick={setKind} />
          <Faces value={reader} onPick={setReader} />
        </div>
        <div className="office-fields">
          <label>
            <b>{bi('Your facts', 'আপনার তথ্য')}</b>
            <textarea
              rows={4}
              value={facts}
              onChange={(e) => setTyped({ ...typed, [kind.id]: e.target.value })}
            />
          </label>
        </div>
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
          icon: 'person',
          word: { en: 'Reader', bn: 'পাঠক' },
          text: { en: 'Tell the AI who will read the letter.', bn: 'চিঠিটি কে পড়বেন, এআইকে বলুন।' },
        },
        {
          icon: 'list',
          word: { en: 'Facts', bn: 'তথ্য' },
          text: { en: 'Give the names, dates and places yourself.', bn: 'নাম, তারিখ ও জায়গা নিজে দিন।' },
        },
        {
          icon: 'check',
          word: { en: 'Check', bn: 'যাচাই' },
          text: { en: 'Read it once more before you send it.', bn: 'পাঠানোর আগে আরেকবার পড়ুন।' },
        },
      ]}
    />
  );
}
