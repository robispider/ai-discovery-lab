import { useT } from '../../i18n';
import { CopyOfficeText } from '../kit';
import { MOPA_CHARTER } from './mopa-charter';

export function CharterExcerpt() {
  const { bi, num, pick } = useT();
  const { title, locator, checkedOn, fields, url } = MOPA_CHARTER;
  const checked = bi(`Classroom copy checked ${checkedOn}`, `শ্রেণিকক্ষের কপি যাচাই: ${num(checkedOn)}`);
  const text = [
    pick(title),
    pick(locator),
    checked,
    ...fields.map(({ label, value }) => `${pick(label)} — ${pick(value)}`),
    url,
  ].join('\n');
  return (
    <details>
      <summary>{pick(title)}</summary>
      <p>{pick(locator)}</p>
      <dl className="office-guide">
        {fields.map(({ id, label, value }) => (
          <div key={id}>
            <dt>{pick(label)}</dt>
            <dd>{pick(value)}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">{checked}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        {bi('Open official charter', 'সরকারি চার্টার খুলুন')} ↗
      </a>
      <div>
        <CopyOfficeText
          text={text}
          label={bi('Copy charter excerpt', 'চার্টারের অংশ কপি করুন')}
          hint={bi('Use this dated excerpt for practice.', 'অনুশীলনে তারিখসহ এই অংশটি ব্যবহার করুন।')}
        />
      </div>
    </details>
  );
}
