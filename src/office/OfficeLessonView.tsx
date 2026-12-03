import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { useT } from '../i18n';
import { useCurrentInView } from '../shell/useCurrentInView';
import { GuideContext, useGuide } from './guideContext';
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
  return <LessonFrame key={lesson.id} lesson={lesson} />;
}

function LessonFrame({ lesson }: { lesson: OfficeLesson }) {
  const [activeTerm, setActiveTerm] = useState<string | null>(null);
  return (
    <GuideContext.Provider
      value={{
        activeTerm,
        openTerm: (id) => setActiveTerm(id),
        closeTerm: () => setActiveTerm(null),
      }}
    >
      <div className="lesson office-lesson">
        <Slides lesson={lesson} content={lesson.content} />
        <Panel lesson={lesson} content={lesson.content} />
        <Strip current={lesson.id} />
      </div>
    </GuideContext.Provider>
  );
}

function Slides({ lesson, content }: { lesson: OfficeLesson; content: OfficeContent }) {
  const { t, bi, pick, num } = useT();
  const navigate = useNavigate();
  const finish = useOffice((s) => s.finish);
  const { activeTerm, openTerm, closeTerm } = useGuide();
  const [current, setCurrent] = useState(0);
  const last = current === SLIDES.length - 1;
  const next = OFFICE_LESSONS.find((l) => l.n === lesson.n + 1);

  const demoTerms = content.guide.filter((g) => g.Demo && g.id);
  const hasDemos = demoTerms.length > 0;
  const selectedTerm = demoTerms.find((g) => g.id === activeTerm) ?? null;
  const ActiveDemo = selectedTerm?.Demo;

  return (
    <section className="stage" aria-label={pick(lesson.title)}>
      <div className="step-brief">
        <span className="step-brief-n" aria-hidden="true">
          {selectedTerm ? 'Aa' : num(current + 1)}
        </span>
        <div aria-live="polite">
          {selectedTerm ? (
            <>
              <b>
                {content.guideTitle ? pick(content.guideTitle) : bi('Key words', 'মূল শব্দ')} ·{' '}
                {pick(selectedTerm.term)}
              </b>
              <p>{pick(selectedTerm.text)}</p>
            </>
          ) : (
            <>
              <b>{t(`office.${SLIDES[current]}`)}</b>
              <p>{pick(content.slides[SLIDES[current]].brief)}</p>
            </>
          )}
        </div>
        {selectedTerm ? (
          <button type="button" className="btn ghost" onClick={closeTerm}>
            ← {bi(`Back to step ${num(current + 1)}`, `ধাপ ${num(current + 1)}-এ ফিরুন`)}
          </button>
        ) : (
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
        )}
      </div>

      {/* Every slide stays mounted, so going back keeps what the learner did. */}
      <div className="stage-body office-stage">
        {SLIDES.map((id, i) => {
          const { View } = content.slides[id];
          return (
            <div
              key={id}
              className={`office-slide office-slide-${id}`}
              hidden={Boolean(selectedTerm) || i !== current}
            >
              <View />
            </div>
          );
        })}

        {selectedTerm && ActiveDemo && (
          <div className="office-slide office-slide-terms office-pop">
            <div
              className="term-tabs"
              role="group"
              aria-label={content.guideTitle ? pick(content.guideTitle) : bi('Key words', 'মূল শব্দ')}
            >
              {demoTerms.map((item) => {
                const itemId = item.id!;
                return (
                  <button
                    key={itemId}
                    type="button"
                    aria-pressed={itemId === selectedTerm.id}
                    onClick={() => openTerm(itemId)}
                  >
                    <b>{pick(item.term)}</b>
                    <span>{pick(item.text)}</span>
                  </button>
                );
              })}
            </div>
            <ActiveDemo key={selectedTerm.id} />
          </div>
        )}
      </div>

      <div className="cycle" role="group" aria-label={t('office.steps')}>
        {SLIDES.map((id, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={!selectedTerm && i === current}
            onClick={() => {
              closeTerm();
              setCurrent(i);
            }}
          >
            <b className="mono">{num(i + 1)}</b>
            {t(`office.${id}`)}
          </button>
        ))}
        {hasDemos && (
          <button
            type="button"
            className="cycle-terms"
            aria-pressed={Boolean(selectedTerm)}
            onClick={() => openTerm(selectedTerm?.id ?? demoTerms[0].id!)}
          >
            <b className="mono">Aa</b>
            {bi('5 AI words', '৫টি শব্দ')}
          </button>
        )}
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
  const { t, bi, pick } = useT();
  const { activeTerm, openTerm, closeTerm } = useGuide();
  const group = OFFICE_GROUPS.find((g) => g.id === lesson.group);
  const hasDemos = content.guide.some((g) => g.Demo && g.id);

  return (
    <aside className="panel office-panel" aria-label={t('office.guide')}>
      <div className="panel-head">
        {group && <span className="chip">{pick(group.title)}</span>}
        <span className="panel-pos mono">{t('lesson.number', { n: lesson.n })}</span>
        <h1 className="panel-title">{pick(lesson.title)}</h1>
      </div>
      <div className="panel-body">
        <p>{pick(lesson.summary)}</p>
        {content.guideTitle && (
          <div className="office-guide-head">
            <h2 className="eyebrow">{pick(content.guideTitle)}</h2>
            {hasDemos && (
              <span className="office-guide-hint">
                {bi('Tap to try on main stage', 'মূল অংশে দেখতে চাপ দিন')}
              </span>
            )}
          </div>
        )}
        {hasDemos ? (
          <div
            className="office-guide interactive"
            role="group"
            aria-label={content.guideTitle ? pick(content.guideTitle) : t('office.guide')}
          >
            {content.guide.map((item) => {
              const itemId = item.id ?? item.term.en;
              const on = activeTerm === itemId;
              return (
                <button
                  key={item.term.en}
                  type="button"
                  className="office-guide-btn"
                  aria-pressed={on}
                  onClick={() => (on ? closeTerm() : openTerm(itemId))}
                >
                  <span className="office-guide-term">{pick(item.term)}</span>
                  <span className="office-guide-def">{pick(item.text)}</span>
                  <span className="office-guide-arrow" aria-hidden="true">
                    {on ? '✕' : '→'}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <dl className="office-guide">
            {content.guide.map(({ term, text }) => (
              <div key={term.en}>
                <dt>{pick(term)}</dt>
                <dd>{pick(text)}</dd>
              </div>
            ))}
          </dl>
        )}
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

/** All office lessons along the bottom. The current one stays in view. */
function Strip({ current }: { current: string }) {
  const { t, pick, num } = useT();
  const finished = useOffice((s) => s.finished);
  const stripRef = useCurrentInView(current);
  return (
    <nav className="film office-film" aria-label={t('film.lessons')}>
      <ol ref={stripRef}>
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
