import { useState } from 'react';
import { Link } from 'react-router';
import { useT, type Bi } from '../../i18n';
import { Card } from '../../lessons/kit';
import { copyText } from '../copy';
import { INFO, INFO_FILE, PROJECT_NAME, useDraftText } from '../draft';
import { Recall } from '../kit';
import { Notice } from '../Notice';
import { ALL, REQUEST } from '../sample';
import type { Gift, Tool } from './tools';
import './tools.css';

/* ---------- 1. Where do you type? ---------- */
export function WhereToAsk({ tool }: { tool: Tool }) {
  const { bi, pick } = useT();
  const [place, setPlace] = useState(tool.places[0]);
  return (
    <>
      <Card title={bi(`Where do you type in ${tool.name}?`, `${tool.name}-এ কোথায় লিখবেন?`)}>
        <div className="tl-window">
          <div className="tl-side" role="group" aria-label={tool.name}>
            {tool.places.map((p) => (
              <button key={p.id} type="button" aria-pressed={p === place} onClick={() => setPlace(p)}>
                {pick(p.name)}
              </button>
            ))}
          </div>
          <div className="tl-main">
            <p className="office-prompt">{pick(REQUEST)}</p>
          </div>
        </div>
        <p role="status" className="office-big">
          {pick(place.note)}
        </p>
      </Card>
      <Card title={bi('What you get', 'যা পাবেন')}>
        <div key={place.id} className="office-pop">
          <Notice has={place.has} />
        </div>
      </Card>
    </>
  );
}

/* ---------- 2 and 3. The practice screen ---------- */
export function Practice({ tool, guided = false }: { tool: Tool; guided?: boolean }) {
  const { bi, pick, num } = useT();
  const [at, setAt] = useState(0);
  const [missed, setMissed] = useState(false);
  const frame = tool.frames[at];
  const press = (label: Bi) => {
    const right = label.en === frame.press.en;
    setMissed(!right);
    if (right) setAt(at + 1);
  };
  const button = (label: Bi) => (
    <button
      key={label.en}
      type="button"
      className={guided && label.en === frame.press.en ? 'next' : undefined}
      onClick={() => press(label)}
    >
      {pick(label)}
    </button>
  );
  return (
    <>
      <Card title={bi(`Practice screen: ${tool.name}`, `অনুশীলনের পর্দা: ${tool.name}`)} className="tl-screen">
        {frame ? (
          <div className="tl-window">
            <div className="tl-side">{tool.side.map(button)}</div>
            <div className="tl-main" key={at}>
              <b>{pick(frame.title)}</b>
              {frame.buttons.map(button)}
            </div>
          </div>
        ) : (
          <div className="office-answer office-pop">
            <p className="office-prompt">{pick(REQUEST)}</p>
            <Notice has={ALL} />
          </div>
        )}
      </Card>
      <Card title={bi('Four steps', 'চারটি ধাপ')} className="tl-guide">
        <ol className="tl-steps">
          {tool.steps.map((s, i) => {
            const state = !frame || i < frame.step ? 'done' : i === frame.step ? 'now' : undefined;
            return (
              <li key={s.name.en} className={state}>
                <span className="tl-n">{state === 'done' ? '✓' : num(i + 1)}</span>
                <b>{pick(s.name)}</b>
              </li>
            );
          })}
        </ol>
        <p role="status" className="office-big">
          {!frame
            ? bi('Your assistant is ready.', 'আপনার সহকারী তৈরি।')
            : guided || missed
              ? pick(frame.say)
              : bi('What do you press now?', 'এখন কোথায় চাপবেন?')}
        </p>
        {!frame && (
          <button type="button" className="btn ghost" onClick={() => setAt(0)}>
            {bi('Start again', 'আবার শুরু')}
          </button>
        )}
      </Card>
    </>
  );
}

/* ---------- 4. Do it in the real tool ---------- */
const GIFTS: Record<Gift, { name: Bi; file?: string }> = {
  name: { name: { en: 'Copy the name', bn: 'নাম কপি' } },
  instructions: { name: { en: 'Copy the text', bn: 'লেখা কপি' } },
  agents: { name: { en: 'Save AGENTS.md', bn: 'AGENTS.md সেভ' }, file: 'AGENTS.md' },
  info: { name: { en: 'Save the file', bn: 'ফাইল সেভ' }, file: INFO_FILE },
  ask: { name: { en: 'Copy a request', bn: 'অনুরোধ কপি' } },
};

export function DoItForReal({ tool }: { tool: Tool }) {
  const { t, bi, pick, num } = useT();
  const { part, instructions } = useDraftText();
  const [copied, setCopied] = useState<Gift | null>(null);
  const [failed, setFailed] = useState(false);
  const texts: Record<Gift, string> = {
    name: pick(PROJECT_NAME),
    instructions,
    agents: instructions,
    info: part(INFO),
    ask: pick(REQUEST),
  };
  const give = (gift: Gift) => {
    const { name, file } = GIFTS[gift];
    const text = texts[gift];
    if (!text)
      return (
        <Link key={gift} className="btn ghost" to="/office/prepare-your-project">
          {bi('Write it in lesson 12', `${num(12)} নম্বর পাঠে লিখুন`)}
        </Link>
      );
    if (file)
      return (
        <a
          key={gift}
          className="btn ghost"
          download={file}
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`}
        >
          {pick(name)}
        </a>
      );
    return (
      <button
        key={gift}
        type="button"
        className="btn ghost"
        onClick={async () => {
          const ok = await copyText(text);
          setFailed(!ok);
          setCopied(ok ? gift : null);
        }}
      >
        {copied === gift ? bi('✓ Copied', '✓ কপি হয়েছে') : pick(name)}
      </button>
    );
  };
  return (
    <>
      <Card title={bi(`Do it in ${tool.name}`, `${tool.name}-এ করুন`)} className="tl-real">
        <ol className="tl-steps">
          {tool.steps.map((s, i) => (
            <li key={s.name.en}>
              <span className="tl-n">{num(i + 1)}</span>
              <b>{pick(s.name)}</b>
              <small>{pick(s.where)}</small>
              {s.gifts.length > 0 && <span className="tl-gifts">{s.gifts.map(give)}</span>}
            </li>
          ))}
        </ol>
      </Card>
      <Card title={bi('Check the first answer', 'প্রথম উত্তর মিলিয়ে দেখুন')}>
        <ul className="office-list">
          <li>{bi('Does it follow your rules?', 'আপনার নিয়ম মেনেছে?')}</li>
          <li>{bi('Does it have your format?', 'আপনার ছকে লিখেছে?')}</li>
          <li>{bi('Are your office’s facts right?', 'অফিসের তথ্য ঠিক আছে?')}</li>
        </ul>
        <a className="btn" href={tool.url} target="_blank" rel="noopener noreferrer">
          {bi(`Open ${tool.name}`, `${tool.name} খুলুন`)} ↗
        </a>
        <p role="status" className="muted">
          {failed ? t('office.copyFailed') : t('office.private')}
        </p>
      </Card>
    </>
  );
}

/* ---------- 5. Remember ---------- */
export function Remember({ tool }: { tool: Tool }) {
  const folder = tool.id === 'antigravity';
  return (
    <Recall
      cards={[
        {
          icon: 'words',
          className: 'part-rules',
          word: folder ? { en: 'AGENTS.md', bn: 'AGENTS.md' } : { en: 'Instructions', bn: 'Instructions' },
          text: { en: 'It holds your rules and format.', bn: 'এখানে নিয়ম ও ছক থাকে।' },
        },
        {
          icon: 'home',
          className: 'part-info',
          word: folder ? { en: 'Folder', bn: 'ফোল্ডার' } : { en: 'Files', bn: 'ফাইল' },
          text: { en: 'It can read your office information here.', bn: 'এখান থেকে অফিসের তথ্য পড়ে।' },
        },
        {
          icon: 'ask',
          className: 'part-format',
          word: { en: 'New chat', bn: 'নতুন চ্যাট' },
          text: { en: 'Start it inside the project.', bn: 'Project-এর ভেতরে শুরু করুন।' },
        },
      ]}
    />
  );
}
