import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { useT } from '../i18n';
import { OFFICE_GROUPS, OFFICE_LESSONS } from './registry';
import { useOffice } from './store';
import { SLIDES, type OfficeContent, type OfficeLesson } from './types';
import '../lessons/kit/kit.css';
import './office.css';
import './slides.css';

/** An office lesson in the same frame as the AI Lab: slide, steps, side panel and lesson strip. */
export function OfficeLessonView() {
  const { id } = useParams();
  const lesson = OFFICE_LESSONS.find((l) => l.id === id);
  if (!lesson) return <Navigate to="/office" replace />;
  return (
    <div className="lesson office-lesson">
      <Slides key={lesson.id} lesson={lesson} content={lesson.content} />
      <Panel lesson={lesson} content={lesson.content} />
      <Strip current={lesson.id} />
    </div>
  );
}

function Slides({ lesson, content }: { lesson: OfficeLesson; content: OfficeContent }) {
  const { t, pick, num } = useT();
  const navigate = useNavigate();
  const finish = useOffice((s) => s.finish);
  const [current, setCurrent] = useState(0);
  const last = current === SLIDES.length - 1;
  const next = OFFICE_LESSONS.find((l) => l.n === lesson.n + 1);

  return (
    <section className="stage" aria-label={pick(lesson.title)}>
      <div className="step-brief">
        <span className="step-brief-n" aria-hidden="true">
          {num(current + 1)}
        </span>
        <div aria-live="polite">
          <b>{t(`office.${SLIDES[current]}`)}</b>
          <p>{pick(content.slides[SLIDES[current]].brief)}</p>
        </div>
        <button
          type="button"
          className={last ? 'btn' : 'btn ghost'}
          onClick={() => {
            if (!last) return setCurrent(current + 1);
            finish(lesson.id);
            navigate(next ? `/office/${next.id}` : '/office');
          }}
        >
          {!last ? `${t('kit.next')} →` : next ? `${t('office.next')} →` : t('office.finish')}
        </button>
      </div>

      {/* Every slide stays mounted, so going back keeps what the learner did. */}
      <div className="stage-body office-stage">
        {SLIDES.map((id, i) => {
          const { View } = content.slides[id];
          return (
            <div key={id} className={`office-slide office-slide-${id}`} hidden={i !== current}>
              <View />
            </div>
          );
        })}
      </div>

      <div className="cycle" role="group" aria-label={t('office.steps')}>
        {SLIDES.map((id, i) => (
          <button key={id} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
            <b className="mono">{num(i + 1)}</b>
            {t(`office.${id}`)}
          </button>
        ))}
      </div>
    </section>
  );
}

const TOOLS = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/' },
  { name: 'Gemini', url: 'https://gemini.google.com/' },
  { name: 'Copilot', url: 'https://copilot.microsoft.com/' },
  { name: 'Claude', url: 'https://claude.ai/' },
];

function Panel({ lesson, content }: { lesson: OfficeLesson; content: OfficeContent }) {
  const { t, pick } = useT();
  const group = OFFICE_GROUPS.find((g) => g.id === lesson.group);
  return (
    <aside className="panel office-panel" aria-label={t('office.guide')}>
      <div className="panel-head">
        {group && <span className="chip">{pick(group.title)}</span>}
        <span className="panel-pos mono">{t('lesson.number', { n: lesson.n })}</span>
        <h1 className="panel-title">{pick(lesson.title)}</h1>
      </div>
      <div className="panel-body">
        <p>{pick(lesson.summary)}</p>
        {content.guideTitle && <h2 className="eyebrow">{pick(content.guideTitle)}</h2>}
        <dl className="office-guide">
          {content.guide.map(({ term, text }) => (
            <div key={term.en}>
              <dt>{pick(term)}</dt>
              <dd>{pick(text)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="try">
        <h2 className="eyebrow">{t('office.openTool')}</h2>
        <div className="office-tools">
          {TOOLS.map((tool) => (
            <a
              key={tool.name}
              className="btn ghost"
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {tool.name} ↗
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

/** All office lessons along the bottom, sized to fit without scrolling. */
function Strip({ current }: { current: string }) {
  const { t, pick, num } = useT();
  const finished = useOffice((s) => s.finished);
  return (
    <nav className="film office-film" aria-label={t('film.lessons')}>
      <ol>
        {OFFICE_LESSONS.map((l) => (
          <li key={l.id}>
            <Link
              to={`/office/${l.id}`}
              className="film-card"
              aria-current={l.id === current ? 'page' : undefined}
            >
              <span className="film-n mono">{finished.includes(l.id) ? '✓' : num(l.n)}</span>
              <span className="film-t">{pick(l.short)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
