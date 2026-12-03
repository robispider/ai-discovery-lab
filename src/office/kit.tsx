/* Building blocks shared by the office lessons' slides. */
import { useState, type ComponentProps, type ReactNode } from 'react';
import { useT, type Bi } from '../i18n';
import { Card } from '../lessons/kit';
import { Face, Icon, type IconId } from './art';
import { copyText } from './copy';

/** A row of buttons to pick one thing: an example, a question, a job. */
export function Choices<T extends { id: string; name: Bi; icon?: IconId }>({
  label,
  items,
  value,
  onPick,
  done,
  look,
}: {
  label: string;
  items: T[];
  value?: T;
  onPick: (item: T) => void;
  /** Marks an item as answered. */
  done?: (item: T) => boolean;
  /** One button per line, or a row of picture tiles. */
  look?: 'stack' | 'tiles';
}) {
  const { pick } = useT();
  return (
    <div className={`office-choices ${look ?? ''}`} role="group" aria-label={label}>
      {items.map((item) => (
        <button key={item.id} type="button" aria-pressed={item.id === value?.id} onClick={() => onPick(item)}>
          {item.icon && <Icon id={item.icon} />}
          {pick(item.name)}
          {done?.(item) && ' ✓'}
        </button>
      ))}
    </div>
  );
}

export interface Option {
  id: string;
  name: Bi;
  icon?: IconId;
  className?: string;
  /** What happens if this wrong answer is chosen. */
  result?: Bi;
}

export interface Question {
  id: string;
  /** Short name on the question's button. */
  name: Bi;
  answer: string;
  why: Bi;
  /** Only when the options differ from question to question. */
  options?: Option[];
}

/** One situation at a time: a picture that reacts, and the answers beside it. */
export function Quiz<Q extends Question>({
  questions,
  options = [],
  ask,
  retry,
  scene,
}: {
  questions: Q[];
  options?: Option[];
  /** Shown until the learner answers. */
  ask: Bi;
  /** Shown after a wrong answer that has no result of its own. */
  retry: Bi;
  scene: (question: Q, choice: string | undefined) => ReactNode;
}) {
  const { bi, pick } = useT();
  const [current, setCurrent] = useState(questions[0]);
  const [choices, setChoices] = useState<Record<string, string>>({});
  const choice = choices[current.id];
  const right = choice === current.answer;
  const shown = current.options ?? options;
  return (
    <Card className="office-quiz">
      <Choices
        label={bi('Questions', 'প্রশ্ন')}
        items={questions}
        value={current}
        onPick={setCurrent}
        done={(q) => choices[q.id] === q.answer}
      />
      <div className="office-split">
        <div className="office-scene" key={current.id}>
          {scene(current, choice)}
        </div>
        <div className="office-answers">
          <p className="office-big">{pick(ask)}</p>
          <div className="office-options one" role="group" aria-label={bi('Answers', 'উত্তর')}>
            {shown.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={choice === o.id}
                className={[o.className, choice === o.id && (right ? 'right' : 'wrong')]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setChoices({ ...choices, [current.id]: o.id })}
              >
                {o.icon && <Icon id={o.icon} />}
                {pick(o.name)}
              </button>
            ))}
          </div>
          <p role="status" className="office-feedback">
            {right ? (
              <>
                <b>{bi('Yes.', 'ঠিক।')}</b> {pick(current.why)}
              </>
            ) : (
              choice && pick(shown.find((o) => o.id === choice)?.result ?? retry)
            )}
          </p>
        </div>
      </div>
    </Card>
  );
}

/** A person saying something, with a face that fits. */
export function Says({ children, ...face }: ComponentProps<typeof Face> & { children: ReactNode }) {
  return (
    <div className="office-says">
      <p className="office-say office-big">{children}</p>
      <Face {...face} />
    </div>
  );
}

/** A prepared AI answer, labelled as an example. */
export function AiAnswer({ aside, children }: { aside?: ReactNode; children: ReactNode }) {
  const { t, bi } = useT();
  return (
    <Card title={bi('What the AI writes', 'এআই যা লেখে')} aside={aside}>
      <div className="office-answer">{children}</div>
      <p className="muted office-note">{t('office.example')}</p>
    </Card>
  );
}

/** A finished prompt, ready to copy into an AI tool. */
export function CopyPrompt({ text, title }: { text: string; title?: string }) {
  const { bi } = useT();
  return (
    <Card title={title ?? bi('Your prompt', 'আপনার প্রম্পট')}>
      {text && <p className="office-prompt">{text}</p>}
      <CopyOfficeText text={text} />
    </Card>
  );
}

export function CopyOfficeText({
  text,
  label,
  disabled = false,
  hint,
}: {
  text: string;
  label?: string;
  disabled?: boolean;
  hint?: string;
}) {
  const { t } = useT();
  // Remember what was copied, so the message goes away once the prompt changes.
  const [last, setLast] = useState<{ text: string; ok: boolean } | null>(null);
  const result = last?.text === text ? last : null;
  return (
    <>
      <button
        type="button"
        className="btn"
        disabled={disabled || !text.trim()}
        onClick={async () => setLast({ text, ok: await copyText(text) })}
      >
        {label ?? t('office.copy')}
      </button>
      <p role="status" className="muted">
        {result ? t(result.ok ? 'office.copied' : 'office.copyFailed') : (hint ?? t('office.private'))}
      </p>
    </>
  );
}

export interface RecallCard {
  icon: IconId;
  word: Bi;
  text: Bi;
  className?: string;
}

/** A closing slide to play: say what each word means, then turn the card to check. */
export function Recall({ cards }: { cards: RecallCard[] }) {
  const { bi, pick } = useT();
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div className="office-recall">
      {cards.map(({ icon, word, text, className }) => {
        const turned = open.includes(word.en);
        return (
          <button
            key={word.en}
            type="button"
            className={className}
            aria-expanded={turned}
            onClick={() => setOpen(turned ? open.filter((w) => w !== word.en) : [...open, word.en])}
          >
            <Icon id={icon} />
            <b>{pick(word)}</b>
            <span>{turned ? pick(text) : bi('Tap to check', 'দেখতে চাপ দিন')}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Text with its [blanks] marked, so it is clear what the AI did not know. */
export function Blanks({ text }: { text: string }) {
  return text
    .split(/(\[[^\]]+\])/)
    .map((piece, i) => (piece.startsWith('[') ? <mark key={i}>{piece}</mark> : piece));
}
