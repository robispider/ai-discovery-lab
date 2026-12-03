import { useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useT } from '../i18n';
import { CopyOfficeText } from './kit';
import type { OfficeLesson } from './types';
import './prompt-examples.css';

export function PromptCheatSheet({ lessons }: { lessons: readonly OfficeLesson[] }) {
  const { bi, pick, num } = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const title = bi('Prompt cheat sheet', 'প্রম্পটের সংক্ষিপ্ত গাইড');
  const isCourseWide = lessons.length > 1;

  return (
    <>
      <button
        type="button"
        className="btn ghost office-cheat-trigger"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        {title}
      </button>
      <dialog
        ref={dialog}
        className="office-example-dialog office-cheat-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
      >
        <header>
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="btn ghost" onClick={() => dialog.current?.close()}>
            {bi('Close', 'বন্ধ করুন')}
          </button>
        </header>
        {open && (
          <div className="office-example-content office-cheat-content">
            <p>
              {bi(
                'Replace the words in brackets with your own details.',
                'বন্ধনীর ভেতরের লেখার জায়গায় আপনার কাজের তথ্য বসান।',
              )}
            </p>
            {lessons.map(({ id, n, title, content: { promptExamples } }) => {
              if (!promptExamples?.length) return null;
              const lessonLabel = `${num(n)}. ${pick(title)}`;
              return (
                <section key={id}>
                  <h3>{isCourseWide ? <Link to={`/office/${id}`}>{lessonLabel}</Link> : lessonLabel}</h3>
                  <ul className="office-cheat-list" role="list">
                    {promptExamples.map(({ id, title, cheatSheet: { template, review } }) => (
                      <li key={id}>
                        <h4>{pick(title)}</h4>
                        <p className="office-cheat-template">{pick(template)}</p>
                        <p>
                          <b>{bi('Check', 'যাচাই')}</b> {pick(review)}
                        </p>
                        <div className="office-cheat-copy">
                          <CopyOfficeText
                            text={pick(template)}
                            label={bi('Copy template', 'টেমপ্লেট কপি করুন')}
                            hint=""
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </dialog>
    </>
  );
}
