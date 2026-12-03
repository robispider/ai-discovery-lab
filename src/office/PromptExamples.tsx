import { useId, useRef, useState } from 'react';
import { useT } from '../i18n';
import { Choices, CopyOfficeText } from './kit';
import type { OfficePromptExample } from './types';
import './prompt-examples.css';

export function PromptExamples({ examples }: { examples: readonly OfficePromptExample[] }) {
  const { bi, pick } = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [currentId, setCurrentId] = useState<string | null>(null);
  const current = examples.find((example) => example.id === currentId);

  return (
    <>
      <button
        type="button"
        className="btn office-example-trigger"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setCurrentId(examples[0].id);
        }}
      >
        {bi('Try an example prompt', 'নমুনা প্রম্পট দিয়ে পরীক্ষা করুন')}
      </button>
      <dialog
        ref={dialog}
        className="office-example-dialog"
        aria-labelledby={titleId}
        onClose={() => setCurrentId(null)}
      >
        <header>
          <h2 id={titleId}>{bi('Try an example prompt', 'নমুনা প্রম্পট দিয়ে পরীক্ষা করুন')}</h2>
          <button type="button" className="btn ghost" onClick={() => dialog.current?.close()}>
            {bi('Close', 'বন্ধ করুন')}
          </button>
        </header>
        {current && (
          <div className="office-example-content">
            {examples.length > 1 && (
              <Choices
                label={bi('Example tasks', 'নমুনা কাজ')}
                items={examples.map((example) => ({ id: example.id, name: example.title }))}
                value={{ id: current.id, name: current.title }}
                onPick={(example) => setCurrentId(example.id)}
              />
            )}
            <h3>{pick(current.title)}</h3>
            <pre>{pick(current.prompt)}</pre>
            <p>
              <b>{bi('What to look for', 'উত্তরে যা মিলিয়ে দেখবেন')}</b> {pick(current.check)}
            </p>
          </div>
        )}
        {current && (
          <footer>
            <CopyOfficeText
              key={current.id}
              text={pick(current.prompt)}
              label={bi('Copy example prompt', 'নমুনা প্রম্পট কপি করুন')}
              hint={bi(
                'Paste it into your AI tool and compare the result.',
                'এআই টুলে পেস্ট করে উত্তরটি মিলিয়ে দেখুন।',
              )}
            />
          </footer>
        )}
      </dialog>
    </>
  );
}
