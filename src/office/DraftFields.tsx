import { useT } from '../i18n';
import { Icon } from './art';
import { useDraft, useDraftText, type DraftPart } from './draft';
import './draft.css';

/** One part of the learner's assistant, to fill in. */
export function DraftFields({ part }: { part: DraftPart }) {
  const { pick } = useT();
  const { field } = useDraftText();
  const write = useDraft((s) => s.write);
  return (
    <div className="office-fields draft-fields">
      {part.fields.map((f) => (
        <label key={f.id}>
          <b>
            <Icon id={f.icon} /> {pick(f.name)}
          </b>
          <textarea
            rows={1}
            value={field(f)}
            placeholder={f.hint && pick(f.hint)}
            onChange={(e) => write(f.id, e.target.value)}
          />
        </label>
      ))}
    </div>
  );
}
