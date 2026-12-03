import { useState, type ReactNode } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { Face, Robot, type IconId } from '../art';
import { useGuide } from '../guideContext';
import { Choices, CopyPrompt, Recall } from '../kit';
import { SPORTS_DAY, SPORTS_DAY_WHEN } from '../example-prompts';
import './posters.css';

/* ---------- Drawings ---------- */
const tree = (x: number, size: number) => (
  <g key={x} transform={`translate(${x} 120) scale(${size})`}>
    <path className="po-trunk" d="M-5 4v-45h10V4z" />
    <circle className="po-leaf" cx="-17" cy="-50" r="19" />
    <circle className="po-leaf" cx="17" cy="-50" r="19" />
    <circle className="po-leaf" cx="0" cy="-70" r="23" />
  </g>
);

const PICTURES = {
  tree: tree(100, 1.2),
  row: [35, 100, 165].map((x) => tree(x, 0.8)),
  pot: (
    <>
      <path
        className="po-leaf"
        d="M100 72C98 45 78 36 58 38c2 22 18 34 42 34zM100 60c0-24 16-38 40-38 0 24-14 38-40 38z"
      />
      <path d="M100 84V50" stroke="var(--po-trunk)" strokeWidth="5" />
      <path className="po-trunk" d="M66 80h68l-9 42H75z" />
    </>
  ),
} satisfies Record<string, ReactNode>;
type PictureId = keyof typeof PICTURES;

/** The ground is drawn far too wide, so it reaches the edges of any poster shape. */
function Scene({ picture }: { picture: PictureId }) {
  return (
    <svg key={picture} className="po-scene office-pop" viewBox="0 0 200 135" aria-hidden="true">
      <path className="po-ground" d="M-600 120h1400v400H-600z" />
      {PICTURES[picture]}
    </svg>
  );
}

/* ---------- 1. A poster with three mistakes ---------- */
const FLAWS: { id: string; name: Bi; why: Bi }[] = [
  {
    id: 'title',
    name: { en: 'Wrong spelling', bn: 'ভুল বানান' },
    why: { en: 'AI draws letters like a picture.', bn: 'এআই অক্ষরও ছবির মতো আঁকে।' },
  },
  {
    id: 'suns',
    name: { en: 'Two suns', bn: 'দুটি সূর্য' },
    why: { en: 'It can draw things that cannot exist.', bn: 'যা সম্ভব নয়, তা-ও আঁকতে পারে।' },
  },
  {
    id: 'phone',
    name: { en: 'Invented phone number', bn: 'বানানো ফোন নম্বর' },
    why: { en: 'You never gave it a number.', bn: 'আপনি তো কোনো নম্বর দেননি।' },
  },
];

export function BadPoster() {
  const { bi, pick } = useT();
  const [found, setFound] = useState<string[]>([]);
  const spot = (id: string) => ({
    type: 'button' as const,
    'aria-pressed': found.includes(id),
    onClick: () => !found.includes(id) && setFound([...found, id]),
  });
  return (
    <>
      <div className="po-wall">
        <div className="po-poster po-tall po-fresh">
          <button {...spot('title')} className="po-title">
            {bi('TREE PLATNING DAY', 'বৃক্ষরপোন দিবশ')}
          </button>
          <button {...spot('suns')} className="po-suns" aria-label={bi('The sky', 'আকাশ')}>
            <i />
            <i />
          </button>
          <Scene picture="tree" />
          <button {...spot('phone')} className="po-phone">
            {bi('Call 555 0199', 'ফোন ৫৫৫ ০১৯৯')}
          </button>
        </div>
      </div>
      <Card title={bi('What you asked for', 'আপনি যা চেয়েছিলেন')}>
        <p className="office-prompt">
          {bi('Make a poster for tree planting day.', 'বৃক্ষরোপণ দিবসের একটি পোস্টার বানাও।')}
        </p>
        <ul className="po-found" role="status">
          {FLAWS.map((f, i) => (
            <li key={f.id} className={found.includes(f.id) ? 'on' : undefined}>
              {found.includes(f.id) ? (
                <span className="office-pop">
                  <b>{pick(f.name)}.</b> {pick(f.why)}
                </span>
              ) : (
                bi(`Mistake ${i + 1}: tap it on the poster`, 'ভুলটি পোস্টারে খুঁজে চাপ দিন')
              )}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

/* ---------- 2. The poster follows your words ---------- */
interface Option {
  id: string;
  name: Bi;
  say: Bi;
}

const PICTURE: (Option & { id: PictureId })[] = [
  { id: 'tree', name: { en: 'Big tree', bn: 'বড় গাছ' }, say: { en: 'one big tree', bn: 'একটি বড় গাছ' } },
  {
    id: 'row',
    name: { en: 'Row of trees', bn: 'গাছের সারি' },
    say: { en: 'a row of trees', bn: 'এক সারি গাছ' },
  },
  {
    id: 'pot',
    name: { en: 'Seedling', bn: 'চারাগাছ' },
    say: { en: 'a seedling in a pot', bn: 'টবে একটি চারাগাছ' },
  },
];
const COLOURS: Option[] = [
  { id: 'fresh', name: { en: 'Fresh green', bn: 'সতেজ সবুজ' }, say: { en: 'fresh green', bn: 'সতেজ সবুজ' } },
  { id: 'warm', name: { en: 'Warm sunset', bn: 'সূর্যাস্ত' }, say: { en: 'warm sunset', bn: 'সূর্যাস্তের উষ্ণ' } },
  { id: 'bold', name: { en: 'Bold blue', bn: 'গাঢ় নীল' }, say: { en: 'bold blue', bn: 'গাঢ় নীল' } },
];
const SHAPES: Option[] = [
  { id: 'tall', name: { en: 'Wall', bn: 'দেয়াল' }, say: { en: 'tall', bn: 'লম্বা' } },
  { id: 'square', name: { en: 'Facebook', bn: 'ফেসবুক' }, say: { en: 'square', bn: 'চারকোনা' } },
  { id: 'wide', name: { en: 'Screen', bn: 'স্ক্রিন' }, say: { en: 'wide', bn: 'চওড়া' } },
];

export function PosterStudio() {
  const { bi, pick } = useT();
  const { openFlow } = useGuide();
  const [picture, setPicture] = useState(PICTURE[0]);
  const [colour, setColour] = useState(COLOURS[0]);
  const [shape, setShape] = useState(SHAPES[0]);
  return (
    <>
      <Card
        title={bi('Describe it', 'বর্ণনা দিন')}
        aside={
          <button type="button" className="po-style-link" onClick={openFlow}>
            ✦ {bi('Explore art styles →', 'আর্ট স্টাইল দেখুন →')}
          </button>
        }
      >
        <div className="po-groups">
          <b>{bi('Picture', 'ছবি')}</b>
          <Choices label={bi('Picture', 'ছবি')} items={PICTURE} value={picture} onPick={setPicture} />
          <b>{bi('Colours', 'রং')}</b>
          <Choices label={bi('Colours', 'রং')} items={COLOURS} value={colour} onPick={setColour} />
          <b>{bi('Where will it hang?', 'কোথায় থাকবে?')}</b>
          <Choices label={bi('Place', 'জায়গা')} items={SHAPES} value={shape} onPick={setShape} />
        </div>
        <p className="office-prompt">
          {bi('Make a ', 'বৃক্ষরোপণ দিবসের জন্য একটি ')}
          <mark>{pick(shape.say)}</mark>
          {bi(' poster for tree planting day. Show ', ' পোস্টার বানাও। ছবিতে থাকবে ')}
          <mark>{pick(picture.say)}</mark>
          {bi(' in ', ', রং হবে ')}
          <mark>{pick(colour.say)}</mark>
          {bi(' colours.', '।')}
        </p>
      </Card>
      <div className="po-wall">
        <div className={`po-poster po-${shape.id} po-${colour.id}`}>
          <p className="po-title">{bi('Tree Planting Day', 'বৃক্ষরোপণ দিবস')}</p>
          <Scene picture={picture.id} />
        </div>
      </div>
    </>
  );
}

/* ---------- 3. Stamp it ---------- */
const STAMPS: { id: string; name: Bi; stamp: Bi }[] = [
  { id: 'ok', name: { en: 'Fine as it is', bn: 'এভাবেই ঠিক' }, stamp: { en: 'Fine', bn: 'ঠিক আছে' } },
  {
    id: 'label',
    name: { en: 'Say it is AI', bn: 'এআই-এর তৈরি লিখুন' },
    stamp: { en: 'Made with AI', bn: 'এআই-এর তৈরি' },
  },
  { id: 'no', name: { en: 'Don’t use it', bn: 'ব্যবহার নয়' }, stamp: { en: 'Don’t use', bn: 'বাতিল' } },
];

const CASES: { id: string; art: ReactNode; text: Bi; answer: string; why: Bi }[] = [
  {
    id: 'poster',
    art: <Scene picture="row" />,
    text: { en: 'Drawn trees on an event poster', bn: 'অনুষ্ঠানের পোস্টারে আঁকা গাছ' },
    answer: 'ok',
    why: { en: 'Nobody thinks it is a photo.', bn: 'কেউ একে আসল ছবি ভাববে না।' },
  },
  {
    id: 'voice',
    art: (
      <div className="po-voice">
        <Robot />
      </div>
    ),
    text: { en: 'A lifelike AI voice reads your notice', bn: 'মানুষের মতো এআই কণ্ঠে আপনার নোটিশ' },
    answer: 'label',
    why: { en: 'Listeners may think it is a person.', bn: 'শ্রোতারা মানুষ ভাবতে পারেন।' },
  },
  {
    id: 'flood',
    art: (
      <svg viewBox="0 0 200 135" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <path d="M0 0h200v135H0z" fill="var(--paper-2)" />
        <path d="M60 110V62h80v48z" fill="var(--building)" stroke="var(--ink)" strokeWidth="3" />
        <path d="m50 64 50-38 50 38z" fill="var(--warn)" stroke="var(--ink)" strokeWidth="3" />
        <path d="M-20 92q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0v60H-20z" fill="var(--water)" />
      </svg>
    ),
    text: { en: 'A “photo” of a flood that never happened', bn: 'যে বন্যা হয়নি, তার “ছবি”' },
    answer: 'no',
    why: { en: 'It could frighten people.', bn: 'মানুষ আতঙ্কিত হতে পারেন।' },
  },
  {
    id: 'director',
    art: (
      <div className="po-voice">
        <Face look="glasses" color="var(--c3)" />
      </div>
    ),
    text: { en: 'Your director says words they never said', bn: 'পরিচালকের মুখে তাঁর না-বলা কথা' },
    answer: 'no',
    why: { en: 'It is a lie, even with a label.', bn: 'লেখা থাকলেও এটি মিথ্যা।' },
  },
];

export function StampIt() {
  const { bi, pick } = useT();
  const [choices, setChoices] = useState<Record<string, string>>({});
  return (
    <div className="po-cases">
      {CASES.map((c) => {
        const stamp = STAMPS.find((s) => s.id === choices[c.id]);
        const right = stamp?.id === c.answer;
        return (
          <section key={c.id} className="lab-card">
            <div className="po-frame po-fresh">
              {c.art}
              {stamp && (
                <b key={stamp.id} className={right ? 'po-stamp' : 'po-stamp wrong'}>
                  {pick(stamp.stamp)}
                </b>
              )}
            </div>
            <h3>{pick(c.text)}</h3>
            <div className="office-choices stack" role="group" aria-label={pick(c.text)}>
              {STAMPS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={s.id === stamp?.id}
                  onClick={() => setChoices({ ...choices, [c.id]: s.id })}
                >
                  {pick(s.name)}
                </button>
              ))}
            </div>
            <p role="status">
              {right ? (
                <>
                  <b>{bi('Yes.', 'ঠিক।')}</b> {pick(c.why)}
                </>
              ) : (
                stamp && bi('Try another stamp.', 'অন্য সিল দিয়ে দেখুন।')
              )}
            </p>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- 4. Your own event ---------- */
const KINDS: { id: string; icon: IconId; name: Bi; tip: Bi }[] = [
  {
    id: 'poster',
    icon: 'picture',
    name: { en: 'Poster', bn: 'পোস্টার' },
    tip: {
      en: 'Add the words yourself, for example in Canva or PowerPoint.',
      bn: 'লেখাগুলো নিজে বসান, যেমন Canva বা PowerPoint-এ।',
    },
  },
  {
    id: 'video',
    icon: 'video',
    name: { en: 'Video', bn: 'ভিডিও' },
    tip: { en: 'Film the scenes with your phone.', bn: 'দৃশ্যগুলো ফোনেই ধারণ করুন।' },
  },
  {
    id: 'voice',
    icon: 'voice',
    name: { en: 'Voice', bn: 'কণ্ঠ' },
    tip: { en: 'Read it aloud once. Is it easy to say?', bn: 'একবার জোরে পড়ুন। বলতে সহজ লাগছে?' },
  },
];

export function EventMaker() {
  const { bi, pick, num } = useT();
  const { openFlow } = useGuide();
  const [kind, setKind] = useState(KINDS[0]);
  const [typedEvent, setEvent] = useState<string | null>(null);
  const [typedWhen, setWhen] = useState<string | null>(null);
  const event = typedEvent ?? pick(SPORTS_DAY);
  const when = typedWhen ?? pick(SPORTS_DAY_WHEN);
  const about = [event, when]
    .map((x) => x.trim())
    .filter(Boolean)
    .join(', ');
  const prompts: Record<string, string> = {
    poster: bi(
      `Make a tall poster picture for “${event.trim()}”. Use bright colours and one large drawing. Leave empty space at the top. Do not write any words.`,
      `“${event.trim()}” এর জন্য একটি লম্বা পোস্টারের ছবি বানাও। উজ্জ্বল রং ও একটি বড় আঁকা ছবি দাও। উপরে ফাঁকা জায়গা রাখো। কোনো লেখা দিও না।`,
    ),
    video: bi(
      `Plan a 30-second video about: ${about}. Give me four scenes. For each one, say what to film and what to say.`,
      `এই বিষয়ে ৩০ সেকেন্ডের ভিডিওর পরিকল্পনা দাও: ${about}। চারটি দৃশ্য দাও। প্রতিটিতে কী ধারণ করব আর কী বলব লেখো।`,
    ),
    voice: bi(
      `Write a 20-second announcement about: ${about}. Use short sentences that are easy to say aloud. Say the date twice.`,
      `এই বিষয়ে ২০ সেকেন্ডের ঘোষণা লেখো: ${about}। জোরে পড়তে সহজ, এমন ছোট বাক্য দাও। তারিখটি দুবার বলো।`,
    ),
  };
  return (
    <>
      <Card>
        <Choices label={bi('What to make', 'কী বানাবেন')} items={KINDS} value={kind} onPick={setKind} />
        <div className="office-split po-own">
          <div className="po-inputs">
            <label>
              <b>{bi('Event', 'অনুষ্ঠান')}</b>
              <input value={event} maxLength={40} onChange={(e) => setEvent(e.target.value)} />
            </label>
            <label>
              <b>{bi('When and where', 'কখন ও কোথায়')}</b>
              <input value={when} maxLength={60} onChange={(e) => setWhen(e.target.value)} />
            </label>
            <p>
              <b>{bi('Next:', 'এরপর:')}</b> {pick(kind.tip)}
            </p>
            {kind.id === 'poster' && (
              <button type="button" className="po-style-link" onClick={openFlow}>
                ✦ {bi('Pick an art style & combo →', 'আর্ট স্টাইল ও সমন্বয় বাছুন →')}
              </button>
            )}
          </div>
          <div className="po-preview office-pop" key={kind.id}>
            {kind.id === 'poster' && (
              <div className="po-poster po-tall po-warm">
                <p className="po-title">{event}</p>
                <p>{when}</p>
                <svg className="po-scene" viewBox="0 0 200 135" aria-hidden="true">
                  <path className="po-ground" d="M-600 120h1400v400H-600z" />
                  <circle className="po-leaf" cx="100" cy="74" r="46" />
                  <path
                    d="M54 74h92M100 28v92M68 41q28 33 0 66M132 41q-28 33 0 66"
                    fill="none"
                    stroke="var(--po-bg)"
                    strokeWidth="5"
                  />
                </svg>
              </div>
            )}
            {kind.id === 'video' && (
              <ol className="po-film">
                {[bi('Hello', 'শুভেচ্ছা'), event, when, bi('See you there!', 'দেখা হবে!')].map((scene, i) => (
                  <li key={i}>
                    <small>{num(i + 1)}</small>
                    {scene}
                  </li>
                ))}
              </ol>
            )}
            {kind.id === 'voice' && (
              <>
                <div className="po-wave" aria-hidden="true">
                  {[3, 6, 9, 5, 8, 4, 7, 10, 6, 3, 8, 5, 9, 4].map((h, i) => (
                    <i key={i} style={{ height: `${h * 10}%`, animationDelay: `${i * 0.09}s` }} />
                  ))}
                </div>
                <p className="office-say">
                  {event}! {when}.
                </p>
              </>
            )}
          </div>
        </div>
      </Card>
      <CopyPrompt text={event.trim() && prompts[kind.id]} />
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'picture',
          word: { en: 'Picture', bn: 'ছবি' },
          text: {
            en: 'Describe the picture, the colours and the place.',
            bn: 'ছবি, রং আর কোথায় থাকবে, তা বলুন।',
          },
        },
        {
          icon: 'words',
          word: { en: 'Words', bn: 'লেখা' },
          text: {
            en: 'Add names, dates and phone numbers yourself.',
            bn: 'নাম, তারিখ ও ফোন নম্বর নিজে বসান।',
          },
        },
        {
          icon: 'label',
          word: { en: 'Label', bn: 'জানান' },
          text: {
            en: 'If it could look real, say that AI made it.',
            bn: 'আসল মনে হতে পারলে লিখুন যে এআই বানিয়েছে।',
          },
        },
      ]}
    />
  );
}
