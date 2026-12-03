import { Link } from 'react-router';
import { useT } from '../i18n';
import { PromptCheatSheet } from './PromptCheatSheet';
import { OFFICE_GROUPS, OFFICE_LESSONS } from './registry';
import { useOffice } from './store';
import type { OfficeLesson } from './types';
import './office.css';

/** The office course on one screen: a column for each group of lessons. */
export function OfficeHome() {
  const { t, bi, pick } = useT();
  return (
    <div className="office-home">
      <header>
        <h1>{t('office.title')}</h1>
        <p>{t('office.lead')}</p>
        <p>
          <Link to="/office/which-tool">
            {bi(
              'Real office practice — Citizen’s Charter lookup',
              'দাপ্তরিক অনুশীলন — সিটিজেন চার্টারে তথ্য খোঁজা',
            )}
          </Link>
        </p>
        <PromptCheatSheet lessons={OFFICE_LESSONS} />
      </header>
      <div className="office-groups">
        {OFFICE_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`office-${group.id}`}>
            <h2 id={`office-${group.id}`}>{pick(group.title)}</h2>
            <ol>
              {OFFICE_LESSONS.filter((l) => l.group === group.id).map((l) => (
                <li key={l.id}>
                  <LessonCard lesson={l} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}

function LessonCard({ lesson }: { lesson: OfficeLesson }) {
  const { t, pick, num } = useT();
  const finished = useOffice((s) => s.finished.includes(lesson.id));
  return (
    <Link to={`/office/${lesson.id}`} className="office-card">
      <strong>
        {num(lesson.n)}. {pick(lesson.title)}
      </strong>
      <span>{pick(lesson.summary)}</span>
      <em>{finished ? `✓ ${t('office.finished')}` : t('office.minutes', { n: lesson.minutes })}</em>
    </Link>
  );
}
