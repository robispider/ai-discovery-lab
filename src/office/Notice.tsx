import type { ReactNode } from 'react';
import { useT } from '../i18n';
import type { PartId } from './sample';
import './sample.css';

/** Words that came from one part of the project, in that part's colour. */
export function From({ part, children }: { part: PartId; children: ReactNode }) {
  return <span className={`from part-${part}`}>{children}</span>;
}

/** The same notice, written with only the parts of the project the AI was given. */
export function Notice({ has }: { has: PartId[] }) {
  const { bi } = useT();
  const fact = (known: string, unknown: string) =>
    has.includes('info') ? <From part="info">{known}</From> : <mark>[{unknown}]</mark>;
  const time = fact(bi('9 am', 'সকাল ৯টা'), bi('time', 'সময়'));
  return (
    <div className="office-paper sample-notice">
      {has.includes('format') && (
        <>
          <p className="sample-memo">
            <From part="format">{bi('Memo no: [blank]', 'স্মারক নম্বর: [ফাঁকা]')}</From>
            <From part="format">{bi('Date: 3 December 2026', 'তারিখ: ৩ ডিসেম্বর ২০২৬')}</From>
          </p>
          <b>
            <From part="format">
              {bi('Subject: Office closed on 16 December', 'বিষয়: ১৬ ডিসেম্বর অফিস বন্ধ')}
            </From>
          </b>
        </>
      )}
      {has.includes('rules') ? (
        <p>
          <From part="rules">
            {bi(
              'The office is closed on 16 December for Victory Day. It opens again on 17 December at',
              'বিজয় দিবস উপলক্ষে ১৬ ডিসেম্বর অফিস বন্ধ থাকবে। ১৭ ডিসেম্বর',
            )}
          </From>{' '}
          {time}
          {bi('.', ' থেকে আবার খোলা।')}
        </p>
      ) : (
        <p>
          {bi(
            'We are pleased to inform our valued customers that, on the occasion of Victory Day, none of our services will be available on 16 December. We look forward to serving you again on 17 December from',
            'সম্মানিত গ্রাহকবৃন্দের সদয় অবগতির জন্য জানানো যাচ্ছে যে, বিজয় দিবস উপলক্ষে ১৬ ডিসেম্বর আমাদের সকল সেবা কার্যক্রম বন্ধ থাকবে। আশা করি, ১৭ ডিসেম্বর',
          )}{' '}
          {time}
          {bi('.', ' থেকে পুনরায় আপনাদের সেবায় নিয়োজিত হতে পারব।')}
        </p>
      )}
      <p>
        {has.includes('format') && (
          <>
            {fact(bi('Administrative Officer', 'প্রশাসনিক কর্মকর্তা'), bi('post', 'পদ'))}
            <br />
          </>
        )}
        {fact(bi('Shapla Union Parishad', 'শাপলা ইউনিয়ন পরিষদ'), bi('office name', 'অফিসের নাম'))}
      </p>
    </div>
  );
}
