import { useState } from 'react';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { AiAnswer, Choices, CopyOfficeText, Quiz, Recall, type Question } from '../kit';
import './circular-notice.css';

const DEADLINE: Bi = { en: '12 February 2027', bn: '১২ ফেব্রুয়ারি ২০২৭' };
const TRACKER_DEADLINE: Bi = { en: '15 February 2027', bn: '১৫ ফেব্রুয়ারি ২০২৭' };
const CAMP_DATE: Bi = { en: '20 February 2027', bn: '২০ ফেব্রুয়ারি ২০২৭' };
const LOCATION: Bi = { en: 'Ward 7 Community Centre', bn: '৭ নম্বর ওয়ার্ড কমিউনিটি সেন্টার' };
const OWNER_PENDING: Bi = { en: 'Awaiting confirmation', bn: 'নিশ্চিতকরণের অপেক্ষায়' };
const UNKNOWN: Bi = { en: 'Blank', bn: 'ফাঁকা' };

const DOCUMENTS: { id: string; name: Bi; reference: Bi; facts: [Bi, Bi][] }[] = [
  {
    id: 'circular',
    name: { en: 'Current signed circular', bn: 'বর্তমান স্বাক্ষরিত পরিপত্র' },
    reference: { en: 'Circular 07, page 1', bn: 'পরিপত্র ০৭, পৃষ্ঠা ১' },
    facts: [
      [{ en: 'Camp date', bn: 'ক্যাম্পের তারিখ' }, CAMP_DATE],
      [{ en: 'Venue', bn: 'স্থান' }, LOCATION],
      [{ en: 'Registration deadline', bn: 'নিবন্ধনের শেষ তারিখ' }, DEADLINE],
    ],
  },
  {
    id: 'sample',
    name: { en: 'Previous approved notice', bn: 'আগের অনুমোদিত নোটিশ' },
    reference: { en: 'January camp notice, page 1', bn: 'জানুয়ারির ক্যাম্পের নোটিশ, পৃষ্ঠা ১' },
    facts: [
      [
        { en: 'Layout', bn: 'কাঠামো' },
        {
          en: 'Heading, camp date and venue, registration deadline',
          bn: 'শিরোনাম, ক্যাম্পের তারিখ ও স্থান, নিবন্ধনের শেষ তারিখ',
        },
      ],
      [
        { en: 'Previous deadline', bn: 'আগের শেষ তারিখ' },
        { en: '10 January 2027', bn: '১০ জানুয়ারি ২০২৭' },
      ],
    ],
  },
  {
    id: 'tracker',
    name: { en: 'Internal tracker', bn: 'অভ্যন্তরীণ ট্র্যাকার' },
    reference: { en: 'Tracker, row 4', bn: 'ট্র্যাকার, সারি ৪' },
    facts: [
      [{ en: 'Registration deadline', bn: 'নিবন্ধনের শেষ তারিখ' }, TRACKER_DEADLINE],
      [{ en: 'Responsible officer', bn: 'দায়িত্বপ্রাপ্ত কর্মকর্তা' }, UNKNOWN],
    ],
  },
];

export function ReadSources() {
  const { bi, pick } = useT();
  const [document, setDocument] = useState(DOCUMENTS[0]);
  return (
    <>
      <Card title={bi('Source documents', 'উৎস নথি')}>
        <Choices
          look="stack"
          label={bi('Documents', 'নথি')}
          items={DOCUMENTS}
          value={document}
          onPick={setDocument}
        />
      </Card>
      <Card title={pick(document.reference)}>
        <dl className="office-guide">
          {document.facts.map(([field, value]) => (
            <div key={field.en}>
              <dt>{pick(field)}</dt>
              <dd>{pick(value)}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </>
  );
}

export function Evidence() {
  const { bi, pick } = useT();
  const [circular, , tracker] = DOCUMENTS;
  return (
    <>
      <AiAnswer>
        <p>
          {bi('Registration closes on', 'নিবন্ধনের শেষ তারিখ')} <mark>{pick(TRACKER_DEADLINE)}</mark>.
        </p>
        <p>
          {bi('Contact the Ward Secretary for details.', 'বিস্তারিত জানতে ওয়ার্ড সচিবের সঙ্গে যোগাযোগ করুন।')}
        </p>
      </AiAnswer>
      <Card title={bi('Check against the sources', 'উৎসের সঙ্গে মেলান')}>
        <ul className="office-list">
          <li>
            {pick(circular.reference)} — {pick(DEADLINE)}
          </li>
          <li>
            {pick(tracker.reference)} — {pick(TRACKER_DEADLINE)}
          </li>
          <li>
            {bi(
              'The two dates conflict. The tracker leaves the officer blank, so the draft has no evidence for the Ward Secretary.',
              'দুটি তারিখে অমিল আছে। ট্র্যাকারে কর্মকর্তার ঘরটি ফাঁকা, তাই ওয়ার্ড সচিবের উল্লেখের পক্ষে কোনো তথ্য নেই।',
            )}
          </li>
        </ul>
      </Card>
    </>
  );
}

const CHECKS: (Question & { excerpt: Bi })[] = [
  {
    id: 'format',
    name: { en: 'Old notice', bn: 'পুরোনো নোটিশ' },
    excerpt: {
      en: 'The approved January notice has a heading, venue, and a 10 January deadline.',
      bn: 'জানুয়ারির অনুমোদিত নোটিশে শিরোনাম, স্থান ও ১০ জানুয়ারির সময়সীমা আছে।',
    },
    options: [
      { id: 'layout', name: { en: 'Use its layout', bn: 'কাঠামো ব্যবহার করুন' } },
      { id: 'copy', name: { en: 'Copy its date as well', bn: 'তারিখও কপি করুন' } },
    ],
    answer: 'layout',
    why: {
      en: 'Use the previous notice as a format example and the current circular for facts.',
      bn: 'পুরোনো নোটিশ থেকে কাঠামো আর বর্তমান পরিপত্র থেকে তথ্য নিন।',
    },
  },
  {
    id: 'deadline',
    name: { en: 'Deadline conflict', bn: 'সময়সীমায় অমিল' },
    excerpt: {
      en: 'The signed circular says 12 February. The tracker says 15 February.',
      bn: 'স্বাক্ষরিত পরিপত্রে ১২ ফেব্রুয়ারি। ট্র্যাকারে ১৫ ফেব্রুয়ারি।',
    },
    options: [
      {
        id: 'latest',
        name: {
          en: 'Use 15 February because it gives more time',
          bn: 'বেশি সময় পাওয়া যাবে বলে ১৫ ফেব্রুয়ারি নিন',
        },
      },
      {
        id: 'flag',
        name: {
          en: 'Use 12 February in the draft and flag the conflict',
          bn: 'খসড়ায় ১২ ফেব্রুয়ারি দিয়ে অমিলটি জানান',
        },
      },
    ],
    answer: 'flag',
    why: {
      en: 'Cite the signed circular and ask the reviewer to confirm the final date before publication.',
      bn: 'স্বাক্ষরিত পরিপত্রের উল্লেখ করুন এবং প্রকাশের আগে চূড়ান্ত তারিখ নিশ্চিত করতে বলুন।',
    },
  },
  {
    id: 'owner',
    name: { en: 'Missing officer', bn: 'কর্মকর্তার তথ্য নেই' },
    excerpt: {
      en: 'The officer field in tracker row 4 is blank.',
      bn: 'ট্র্যাকারের ৪ নম্বর সারিতে কর্মকর্তার ঘর ফাঁকা।',
    },
    options: [
      { id: 'assume', name: { en: 'Name the Ward Secretary', bn: 'ওয়ার্ড সচিবের নাম দিন' } },
      {
        id: 'confirm',
        name: {
          en: 'Ask the office to confirm who is responsible',
          bn: 'কে দায়িত্বে আছেন তা দপ্তরের কাছে নিশ্চিত করুন',
        },
      },
    ],
    answer: 'confirm',
    why: {
      en: 'Record the missing officer in your review notes and omit the unverified contact from the notice.',
      bn: 'পর্যালোচনার নোটে ঘাটতিটি লিখুন এবং নোটিশে অযাচাইকৃত যোগাযোগের তথ্য বাদ দিন।',
    },
  },
];

export function Verify() {
  const { pick } = useT();
  return (
    <Quiz
      questions={CHECKS}
      ask={{ en: 'What should you do?', bn: 'কী করবেন?' }}
      retry={{ en: 'Check what the sources support and try again.', bn: 'উৎসের তথ্য মিলিয়ে আবার চেষ্টা করুন।' }}
      scene={({ excerpt }) => <p className="office-paper">{pick(excerpt)}</p>}
    />
  );
}

export function ApprovalDraft() {
  const { bi, pick } = useT();
  const [deadline, setDeadline] = useState('');
  const [owner, setOwner] = useState('');
  const ready = deadline === 'signed' && owner === 'pending';
  const notice = [
    bi('Draft for approval — Citizen service camp', 'অনুমোদনের জন্য খসড়া — নাগরিক সেবা ক্যাম্প'),
    bi(
      `The camp will be held on ${pick(CAMP_DATE)} at ${pick(LOCATION)}.`,
      `ক্যাম্প ${pick(CAMP_DATE)}, ${pick(LOCATION)}।`,
    ),
    bi(`Registration deadline: ${pick(DEADLINE)}.`, `নিবন্ধনের শেষ তারিখ: ${pick(DEADLINE)}।`),
  ].join('\n');
  const reviewNotes = [
    bi('Internal review notes', 'অভ্যন্তরীণ পর্যালোচনার নোট'),
    bi(
      'Circular 07, page 1 supports the camp date, venue and draft deadline. The January notice supplies the layout.',
      'তারিখ, স্থান ও সময়সীমা — পরিপত্র ০৭, পৃষ্ঠা ১। কাঠামো — জানুয়ারির নোটিশ।',
    ),
    bi(
      'Confirm the deadline before issue. The signed circular says 12 February; tracker row 4 says 15 February.',
      'জারির আগে সময়সীমা নিশ্চিত করুন। পরিপত্রে ১২ ফেব্রুয়ারি, ট্র্যাকারের ৪ নম্বর সারিতে ১৫ ফেব্রুয়ারি।',
    ),
    bi(
      'Confirm the responsible officer. Tracker row 4 leaves the field blank.',
      'দায়িত্বপ্রাপ্ত কর্মকর্তাকে নিশ্চিত করুন। ট্র্যাকারের ৪ নম্বর সারিতে ঘরটি ফাঁকা।',
    ),
  ].join('\n');

  return (
    <>
      <Card title={bi('Set the draft details', 'খসড়ার তথ্য বাছুন')} className="cn-approval-fields">
        <div className="office-fields">
          <label>
            <b>{bi('Draft registration deadline', 'খসড়ায় নিবন্ধনের শেষ তারিখ')}</b>
            <select value={deadline} onChange={(e) => setDeadline(e.target.value)}>
              <option value="">{bi('Choose a date', 'একটি তারিখ বাছুন')}</option>
              <option value="signed">{pick(DEADLINE)}</option>
              <option value="tracker">{pick(TRACKER_DEADLINE)}</option>
            </select>
          </label>
          <label>
            <b>{bi('Responsible officer', 'দায়িত্বপ্রাপ্ত কর্মকর্তা')}</b>
            <select value={owner} onChange={(e) => setOwner(e.target.value)}>
              <option value="">{bi('Choose a status', 'অবস্থা বাছুন')}</option>
              <option value="pending">{pick(OWNER_PENDING)}</option>
              <option value="secretary">{bi('Ward Secretary', 'ওয়ার্ড সচিব')}</option>
            </select>
          </label>
        </div>
        <p role="status">
          {deadline === 'tracker'
            ? bi(
                'Check the signed circular for the draft deadline.',
                'খসড়ার সময়সীমা স্বাক্ষরিত পরিপত্রে মিলিয়ে দেখুন।',
              )
            : owner === 'secretary'
              ? bi('The tracker gives no name for the officer.', 'ট্র্যাকারে কর্মকর্তার নাম নেই।')
              : ready
                ? bi('Both issues are recorded for the reviewer.', 'দুটি বিষয়ই পর্যালোচকের জন্য লেখা হয়েছে।')
                : null}
        </p>
      </Card>
      <Card title={bi('Approval draft', 'অনুমোদনের খসড়া')} className="cn-approval-draft">
        {ready && (
          <>
            <p className="office-prompt">{notice}</p>
            <p className="office-prompt">{reviewNotes}</p>
          </>
        )}
        <CopyOfficeText
          text={ready ? `${notice}\n\n${reviewNotes}` : ''}
          label={bi('Copy draft and review notes', 'খসড়া ও পর্যালোচনার নোট কপি করুন')}
          hint={bi('For review before issue.', 'জারির আগে পর্যালোচনার জন্য।')}
        />
      </Card>
    </>
  );
}

export function Remember() {
  return (
    <Recall
      cards={[
        {
          icon: 'notice',
          word: { en: 'Cite', bn: 'উল্লেখ করুন' },
          text: { en: 'Name the document and page or row.', bn: 'নথির নাম ও পৃষ্ঠা বা সারি লিখুন।' },
        },
        {
          icon: 'ask',
          word: { en: 'Clarify', bn: 'যাচাই করুন' },
          text: {
            en: 'Flag conflicting values and ask about missing facts.',
            bn: 'অমিল চিহ্নিত করুন এবং অনুপস্থিত তথ্য জানতে চান।',
          },
        },
        {
          icon: 'check',
          word: { en: 'Approve', bn: 'অনুমোদন নিন' },
          text: {
            en: 'Send the draft and review notes to the responsible officer before issuing the notice.',
            bn: 'নোটিশ জারির আগে খসড়া ও পর্যালোচনার নোট দায়িত্বপ্রাপ্ত কর্মকর্তাকে পাঠান।',
          },
        },
      ]}
    />
  );
}
