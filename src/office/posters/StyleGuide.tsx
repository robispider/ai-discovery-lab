import { useId, useState } from 'react';
import { useT } from '../../i18n';
import { Card } from '../../lessons/kit';
import { CopyOfficeText } from '../kit';
import {
  ART_STYLES,
  buildStylePrompt,
  DEFAULT_TOPIC,
  getComboAdvice,
  LAYOUTS,
  MOODS,
  STYLE_COMBOS,
  type ArtStyleId,
  type LayoutId,
  type MoodId,
  type StyleCombo,
} from './styles';

/** Mini visual swatch icon inside each Art Style button so learners recognize styles at a glance. */
function StyleSwatch({ id }: { id: ArtStyleId }) {
  return (
    <svg className="st-swatch" viewBox="0 0 32 24" aria-hidden="true">
      {id === 'flat' && (
        <>
          <rect width="32" height="24" rx="4" fill="var(--accent-soft)" />
          <circle cx="24" cy="7" r="3" fill="var(--warn)" />
          <path d="M0 19q10-6 20-2t12-1v8H0z" fill="var(--c7)" />
          <circle cx="11" cy="12" r="5" fill="var(--c1)" />
          <rect x="10" y="16" width="2" height="5" fill="var(--c6)" />
        </>
      )}
      {id === 'watercolor' && (
        <>
          <rect width="32" height="24" rx="4" fill="var(--card)" />
          <circle cx="11" cy="11" r="7" fill="var(--c1)" opacity="0.38" />
          <circle cx="17" cy="10" r="6" fill="var(--warn)" opacity="0.34" />
          <circle cx="22" cy="15" r="7" fill="var(--c7)" opacity="0.35" />
          <path d="M4 19q12-4 24-1" stroke="var(--c6)" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.65" />
        </>
      )}
      {id === 'isometric' && (
        <>
          <rect width="32" height="24" rx="4" fill="var(--paper-2)" />
          <polygon points="16,4 28,10 16,16 4,10" fill="var(--accent-soft)" stroke="var(--c1)" strokeWidth="1" />
          <polygon points="16,16 28,10 28,16 16,22" fill="var(--c1)" />
          <polygon points="4,10 16,16 16,22 4,16" fill="var(--c5)" />
        </>
      )}
      {id === 'lineart' && (
        <>
          <rect width="32" height="24" rx="4" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="13" cy="11" r="5.5" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M13 16.5V21M6 21h20M22 6l4 4M20 8l4 4" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {id === 'clay' && (
        <>
          <rect width="32" height="24" rx="4" fill="var(--paper-2)" />
          <ellipse cx="16" cy="20" rx="9" ry="2.2" fill="var(--ink)" opacity="0.18" />
          <rect x="8" y="6" width="16" height="13" rx="6.5" fill="var(--c1)" />
          <ellipse cx="13" cy="9.5" rx="3" ry="1.5" fill="var(--on-strong)" opacity="0.55" />
        </>
      )}
      {id === 'woodblock' && (
        <>
          <rect x="1.5" y="1.5" width="29" height="21" rx="2" fill="var(--congested)" stroke="var(--ink)" strokeWidth="2" />
          <rect x="4" y="4" width="24" height="16" fill="none" stroke="var(--warn)" strokeWidth="1" strokeDasharray="2 1.5" />
          <polygon points="16,6 22,12 16,18 10,12" fill="var(--ink)" />
          <circle cx="16" cy="12" r="2.2" fill="var(--congested)" />
        </>
      )}
    </svg>
  );
}

/**
 * Live visual preview showing how the SAME civic park / tree-planting subject transforms
 * across 6 distinct art styles, 4 colour moods, and 4 framing layouts.
 */
function StyleArtwork({
  style,
  mood,
  layout,
  topic,
}: {
  style: ArtStyleId;
  mood: MoodId;
  layout: LayoutId;
  topic: string;
}) {
  const { bi } = useT();
  const uid = useId().replace(/:/g, '');
  const viewBox = layout === 'closeup' ? '38 22 144 106' : '0 0 220 150';

  const artwork = (
    <svg className="st-art-svg" viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-clay-a`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="var(--st-hi)" />
          <stop offset="55%" stopColor="var(--st-a)" />
          <stop offset="100%" stopColor="var(--st-deep)" />
        </radialGradient>
        <radialGradient id={`${uid}-clay-b`} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="var(--st-hi)" />
          <stop offset="50%" stopColor="var(--st-b)" />
          <stop offset="100%" stopColor="var(--st-a)" />
        </radialGradient>
        <pattern id={`${uid}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--st-ink)" strokeWidth="1.2" opacity="0.45" />
        </pattern>
      </defs>

      {/* Sky / Backdrop */}
      <rect x="-40" y="-40" width="300" height="240" fill="var(--st-bg)" />

      {/* 1. FLAT VECTOR */}
      {style === 'flat' && (
        <g>
          <circle cx="176" cy="36" r="18" fill="var(--st-sun)" />
          <rect x="28" y="32" width="44" height="12" rx="6" fill="var(--st-hi)" opacity="0.7" />
          <rect x="130" y="20" width="32" height="9" rx="4.5" fill="var(--st-hi)" opacity="0.55" />
          <path d="M-10 120 Q55 86 120 112 T235 104 V165 H-10 Z" fill="var(--st-ground)" />
          <path d="M-10 132 Q80 114 160 128 T235 122 V165 H-10 Z" fill="var(--st-b)" opacity="0.45" />
          {/* Civic pavilion */}
          <rect x="134" y="84" width="54" height="36" rx="4" fill="var(--st-hi)" />
          <polygon points="128,86 161,64 194,86" fill="var(--st-c)" />
          <rect x="154" y="100" width="14" height="20" rx="2" fill="var(--st-deep)" />
          {/* Geometric hero tree */}
          <rect x="74" y="86" width="10" height="44" rx="3" fill="var(--st-trunk)" />
          <circle cx="62" cy="76" r="22" fill="var(--st-a)" />
          <circle cx="96" cy="78" r="20" fill="var(--st-b)" />
          <circle cx="79" cy="54" r="26" fill="var(--st-a)" />
          {/* Small tree */}
          <rect x="33" y="104" width="6" height="24" rx="2" fill="var(--st-trunk)" />
          <circle cx="36" cy="96" r="14" fill="var(--st-b)" />
        </g>
      )}

      {/* 2. WATERCOLOR */}
      {style === 'watercolor' && (
        <g>
          {/* Soft atmospheric washes */}
          <ellipse cx="168" cy="40" rx="48" ry="32" fill="var(--st-sun)" opacity="0.32" />
          <ellipse cx="64" cy="46" rx="56" ry="26" fill="var(--st-hi)" opacity="0.55" />
          <ellipse cx="115" cy="128" rx="130" ry="38" fill="var(--st-ground)" opacity="0.55" />
          <ellipse cx="52" cy="134" rx="85" ry="28" fill="var(--st-b)" opacity="0.32" />
          {/* Loose watercolor pavilion */}
          <path d="M138 118 Q136 96 140 84 L182 86 Q186 102 183 118 Z" fill="var(--st-hi)" opacity="0.82" />
          <path d="M130 88 Q161 62 192 86 Q160 90 130 88 Z" fill="var(--st-c)" opacity="0.55" />
          <path d="M155 118 V100 Q161 97 167 100 V118" fill="var(--st-deep)" opacity="0.5" />
          {/* Layered translucent paint blobs for canopy */}
          <path d="M77 130 Q79 106 81 84" stroke="var(--st-trunk)" strokeWidth="8" strokeLinecap="round" opacity="0.72" />
          <path d="M79 98 Q66 90 60 80" stroke="var(--st-trunk)" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          <circle cx="62" cy="74" r="25" fill="var(--st-a)" opacity="0.44" />
          <circle cx="95" cy="76" r="24" fill="var(--st-b)" opacity="0.42" />
          <circle cx="79" cy="54" r="29" fill="var(--st-a)" opacity="0.52" />
          <circle cx="88" cy="64" r="18" fill="var(--st-sun)" opacity="0.28" />
          <circle cx="68" cy="62" r="16" fill="var(--st-hi)" opacity="0.25" />
          {/* Soft splatter dots */}
          <circle cx="42" cy="58" r="3.2" fill="var(--st-b)" opacity="0.42" />
          <circle cx="118" cy="48" r="2.4" fill="var(--st-sun)" opacity="0.55" />
          <circle cx="34" cy="108" r="4" fill="var(--st-a)" opacity="0.35" />
          <circle cx="196" cy="62" r="3" fill="var(--st-c)" opacity="0.35" />
        </g>
      )}

      {/* 3. ISOMETRIC 3D */}
      {style === 'isometric' && (
        <g>
          {/* Subtle isometric grid */}
          <path
            d="M0 95 L110 40 L220 95 M0 125 L110 70 L220 125"
            stroke="var(--st-ink)"
            strokeWidth="0.7"
            opacity="0.14"
            fill="none"
          />
          {/* Isometric ground slab */}
          <polygon points="110,48 206,96 110,144 14,96" fill="var(--st-ground)" />
          <polygon points="14,96 110,144 110,152 14,104" fill="var(--st-deep)" opacity="0.55" />
          <polygon points="110,144 206,96 206,104 110,152" fill="var(--st-trunk)" opacity="0.45" />
          {/* Pathway ribbon */}
          <polygon points="62,120 158,72 170,78 74,126" fill="var(--st-hi)" opacity="0.78" />
          {/* Isometric civic building block */}
          <g transform="translate(118 46)">
            <polygon points="28,12 56,26 28,40 0,26" fill="var(--st-c)" />
            <polygon points="0,26 28,40 28,68 0,54" fill="var(--st-hi)" />
            <polygon points="28,40 56,26 56,54 28,68" fill="var(--st-b)" opacity="0.75" />
            <polygon points="8,36 18,41 18,52 8,47" fill="var(--st-deep)" opacity="0.7" />
          </g>
          {/* Isometric faceted hero tree */}
          <g transform="translate(48 44)">
            <ellipse cx="32" cy="64" rx="18" ry="8" fill="var(--st-deep)" opacity="0.22" />
            <polygon points="28,42 36,42 36,63 28,63" fill="var(--st-trunk)" />
            <polygon points="32,8 56,24 32,38 8,24" fill="var(--st-hi)" opacity="0.3" />
            <polygon points="32,6 56,22 32,36 8,22" fill="var(--st-b)" />
            <polygon points="8,22 32,36 32,52 8,38" fill="var(--st-a)" />
            <polygon points="32,36 56,22 56,38 32,52" fill="var(--st-deep)" />
          </g>
          {/* Second smaller isometric tree */}
          <g transform="translate(14 66) scale(0.62)">
            <polygon points="28,42 36,42 36,63 28,63" fill="var(--st-trunk)" />
            <polygon points="32,6 56,22 32,36 8,22" fill="var(--st-sun)" />
            <polygon points="8,22 32,36 32,52 8,38" fill="var(--st-a)" />
            <polygon points="32,36 56,22 56,38 32,52" fill="var(--st-deep)" />
          </g>
        </g>
      )}

      {/* 4. INK LINE ART */}
      {style === 'lineart' && (
        <g stroke="var(--st-ink)" strokeLinecap="round" strokeLinejoin="round">
          {/* Sun rays */}
          <circle cx="176" cy="36" r="14" fill="none" strokeWidth="2" />
          <path d="M176 15v4M176 53v4M155 36h4M193 36h4M162 22l3 3M187 47l3 3M190 22l-3 3M165 47l-3 3" strokeWidth="1.5" />
          {/* Drafting horizon lines */}
          <path d="M-10 122 Q60 100 130 116 T235 110" fill="none" strokeWidth="2" />
          <path d="M-10 122 Q60 100 130 116 T235 110 V160 H-10 Z" fill={`url(#${uid}-hatch)`} stroke="none" />
          {/* Outlined civic pavilion */}
          <rect x="136" y="84" width="50" height="34" fill="var(--st-bg)" strokeWidth="2.2" />
          <polygon points="129,85 161,63 193,85" fill="var(--st-bg)" strokeWidth="2.2" />
          <polygon points="161,63 193,85 161,85" fill={`url(#${uid}-hatch)`} stroke="none" />
          <rect x="154" y="99" width="14" height="19" fill="none" strokeWidth="1.8" />
          {/* Botanical ink hero tree */}
          <path d="M75 128 V86 M85 128 V86 M75 96 L64 84 M85 94 L95 83" fill="none" strokeWidth="2.2" />
          <circle cx="62" cy="76" r="21" fill="var(--st-bg)" strokeWidth="2.2" />
          <circle cx="96" cy="78" r="19" fill="var(--st-bg)" strokeWidth="2.2" />
          <circle cx="79" cy="54" r="25" fill="var(--st-bg)" strokeWidth="2.4" />
          <path d="M84 34 A22 22 0 0 1 99 64 A18 18 0 0 1 82 94" fill={`url(#${uid}-hatch)`} stroke="none" />
          {/* Crisp outline accents */}
          <path d="M62 56 Q72 44 86 48 M34 126 V106" fill="none" strokeWidth="1.6" />
          <circle cx="34" cy="96" r="13" fill="var(--st-bg)" strokeWidth="1.8" />
        </g>
      )}

      {/* 5. 3D SOFT CLAY */}
      {style === 'clay' && (
        <g>
          {/* Soft rounded pillow clouds */}
          <rect x="24" y="26" width="50" height="18" rx="9" fill="var(--st-hi)" opacity="0.88" />
          <circle cx="176" cy="36" r="17" fill={`url(#${uid}-clay-b)`} />
          <ellipse cx="171" cy="30" rx="5" ry="3" fill="var(--st-hi)" opacity="0.65" />
          {/* Plump rounded clay hills */}
          <ellipse cx="78" cy="144" rx="110" ry="38" fill={`url(#${uid}-clay-b)`} opacity="0.85" />
          <ellipse cx="178" cy="142" rx="88" ry="34" fill={`url(#${uid}-clay-a)`} opacity="0.7" />
          {/* Ground cast shadows */}
          <ellipse cx="80" cy="128" rx="28" ry="6" fill="var(--st-deep)" opacity="0.25" />
          <ellipse cx="160" cy="122" rx="30" ry="6" fill="var(--st-deep)" opacity="0.22" />
          {/* Toy-like clay pavilion */}
          <rect x="135" y="84" width="52" height="36" rx="10" fill="var(--st-hi)" />
          <rect x="128" y="70" width="66" height="20" rx="10" fill={`url(#${uid}-clay-b)`} />
          <rect x="153" y="98" width="16" height="22" rx="8" fill="var(--st-deep)" />
          {/* Sculpted clay tree */}
          <rect x="73" y="84" width="14" height="44" rx="7" fill="var(--st-trunk)" />
          <circle cx="62" cy="76" r="22" fill={`url(#${uid}-clay-a)`} />
          <circle cx="96" cy="78" r="20" fill={`url(#${uid}-clay-b)`} />
          <circle cx="79" cy="54" r="27" fill={`url(#${uid}-clay-a)`} />
          {/* Specular clay shine spots */}
          <ellipse cx="70" cy="43" rx="9" ry="5" transform="rotate(-20 70 43)" fill="var(--st-hi)" opacity="0.55" />
          <ellipse cx="55" cy="69" rx="5" ry="3" transform="rotate(-18 55 69)" fill="var(--st-hi)" opacity="0.45" />
        </g>
      )}

      {/* 6. FOLK / WOODBLOCK PRINT */}
      {style === 'woodblock' && (
        <g>
          {/* Decorative carved outer border */}
          <rect x="7" y="7" width="206" height="136" fill="none" stroke="var(--st-ink)" strokeWidth="4" />
          <rect
            x="13"
            y="13"
            width="194"
            height="124"
            fill="none"
            stroke="var(--st-c)"
            strokeWidth="2"
            strokeDasharray="6 3"
          />
          {/* Corner diamond folk motifs */}
          <polygon points="18,18 24,18 18,24" fill="var(--st-ink)" />
          <polygon points="202,18 196,18 202,24" fill="var(--st-ink)" />
          <polygon points="18,132 24,132 18,126" fill="var(--st-ink)" />
          <polygon points="202,132 196,132 202,126" fill="var(--st-ink)" />
          {/* Carved sun with notched rays */}
          <circle cx="172" cy="40" r="14" fill="var(--st-sun)" stroke="var(--st-ink)" strokeWidth="2.5" />
          <circle cx="172" cy="40" r="6" fill="var(--st-bg)" />
          <path
            d="M172 20v4M172 56v4M152 40h4M188 40h4M158 26l3 3M183 51l3 3M186 26l-3 3M161 51l-3 3"
            stroke="var(--st-ink)"
            strokeWidth="2.5"
          />
          {/* Carved wave hills */}
          <path d="M14 116 Q56 96 110 114 T206 108 V136 H14 Z" fill="var(--st-a)" stroke="var(--st-ink)" strokeWidth="2.5" />
          <path d="M22 124 Q60 112 104 124 T198 122" fill="none" stroke="var(--st-bg)" strokeWidth="2" strokeDasharray="7 4" />
          {/* Folk geometric pavilion */}
          <rect x="136" y="84" width="48" height="32" fill="var(--st-bg)" stroke="var(--st-ink)" strokeWidth="2.5" />
          <polygon points="130,85 160,64 190,85" fill="var(--st-c)" stroke="var(--st-ink)" strokeWidth="2.5" />
          <polygon points="160,94 168,104 160,114 152,104" fill="var(--st-ink)" />
          {/* Bold carved folk tree with alpana diamond leaves */}
          <rect x="73" y="84" width="12" height="38" fill="var(--st-ink)" />
          <polygon points="79,28 110,66 79,96 48,66" fill="var(--st-b)" stroke="var(--st-ink)" strokeWidth="3" />
          <polygon points="79,40 98,64 79,84 60,64" fill="var(--st-bg)" stroke="var(--st-ink)" strokeWidth="2" />
          <polygon points="79,50 89,64 79,76 69,64" fill="var(--st-c)" />
          <circle cx="79" cy="64" r="3.5" fill="var(--st-bg)" />
        </g>
      )}
    </svg>
  );

  return (
    <div className={`st-canvas st-mood-${mood} st-layout-${layout}`}>
      {layout === 'top-space' && (
        <div className="st-frame-top">
          <div className="st-text-zone">
            <span className="st-zone-badge">{bi('Your headline here', 'এখানে শিরোনাম বসান')}</span>
            <strong>{topic}</strong>
          </div>
          <div className="st-art-box">{artwork}</div>
        </div>
      )}

      {layout === 'emblem' && (
        <div className="st-frame-emblem">
          <div className="st-medallion">{artwork}</div>
          <strong className="st-emblem-title">{topic}</strong>
        </div>
      )}

      {layout === 'split' && (
        <div className="st-frame-split">
          <div className="st-split-copy">
            <span className="st-zone-badge">{bi('Text column', 'লেখার জায়গা')}</span>
            <strong>{topic}</strong>
            <i />
            <i className="short" />
          </div>
          <div className="st-art-box">{artwork}</div>
        </div>
      )}

      {layout === 'closeup' && (
        <div className="st-frame-closeup">
          {artwork}
          <span className="st-closeup-tag">{topic}</span>
        </div>
      )}
    </div>
  );
}

export function StyleGuide() {
  const { bi, pick, lang } = useT();
  const [styleId, setStyleId] = useState<ArtStyleId>('flat');
  const [moodId, setMoodId] = useState<MoodId>('fresh');
  const [layoutId, setLayoutId] = useState<LayoutId>('top-space');
  const [typedTopic, setTypedTopic] = useState<string | null>(null);
  const [forceEnglishPrompt, setForceEnglishPrompt] = useState(false);

  const style = ART_STYLES.find((s) => s.id === styleId) ?? ART_STYLES[0];
  const mood = MOODS.find((m) => m.id === moodId) ?? MOODS[0];
  const layout = LAYOUTS.find((l) => l.id === layoutId) ?? LAYOUTS[0];
  const topic = typedTopic ?? pick(DEFAULT_TOPIC);

  const activeCombo = STYLE_COMBOS.find((c) => c.style === styleId && c.mood === moodId && c.layout === layoutId);
  const advice = getComboAdvice(styleId, moodId, layoutId);
  const promptLang: 'en' | 'bn' = forceEnglishPrompt ? 'en' : lang;
  const fullPrompt = buildStylePrompt({ topic, style, mood, layout, lang: promptLang });

  const applyCombo = (combo: StyleCombo) => {
    setStyleId(combo.style);
    setMoodId(combo.mood);
    setLayoutId(combo.layout);
  };

  return (
    <div className="st-studio">
      {/* Top strip: Ready-made office combinations */}
      <div className="st-combos-bar">
        <span className="st-combos-label">{bi('Ready-made combos:', 'তৈরি কম্বিনেশন:')}</span>
        <div className="st-combos-list" role="group" aria-label={bi('Ready-made style combinations', 'তৈরি স্টাইল কম্বিনেশন')}>
          {STYLE_COMBOS.map((combo) => (
            <button
              key={combo.id}
              type="button"
              aria-pressed={activeCombo?.id === combo.id}
              onClick={() => applyCombo(combo)}
            >
              {pick(combo.name)}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-column studio */}
      <div className="st-grid">
        {/* Left: Style mixer controls */}
        <Card className="st-controls">
          <div className="st-section">
            <div className="st-sec-head">
              <b>{bi('1. Art style', '১. আর্ট স্টাইল')}</b>
              <span className="st-best-for">{pick(style.bestFor)}</span>
            </div>
            <div className="st-style-grid" role="group" aria-label={bi('Art style', 'আর্ট স্টাইল')}>
              {ART_STYLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === style.id}
                  onClick={() => setStyleId(item.id)}
                >
                  <StyleSwatch id={item.id} />
                  <span>{pick(item.name)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="st-section">
            <b>{bi('2. Colour mood', '২. রঙের আবহ')}</b>
            <div className="st-mood-row" role="group" aria-label={bi('Colour mood', 'রঙের আবহ')}>
              {MOODS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === mood.id}
                  onClick={() => setMoodId(item.id)}
                >
                  <span className={`st-dots st-mood-${item.id}`} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{pick(item.name)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="st-section">
            <b>{bi('3. Layout & framing', '৩. বিন্যাস ও ফ্রেম')}</b>
            <div className="st-layout-row" role="group" aria-label={bi('Layout and framing', 'বিন্যাস ও ফ্রেম')}>
              {LAYOUTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === layout.id}
                  onClick={() => setLayoutId(item.id)}
                >
                  {pick(item.name)}
                </button>
              ))}
            </div>
          </div>

          <label className="st-topic-field">
            <b>{bi('Your topic', 'আপনার বিষয়')}</b>
            <input
              type="text"
              value={topic}
              maxLength={45}
              placeholder={pick(DEFAULT_TOPIC)}
              onChange={(e) => setTypedTopic(e.target.value)}
            />
          </label>
        </Card>

        {/* Right: Live preview + Combination coach + Copyable prompt */}
        <Card className="st-preview-card">
          <div className="st-preview-head">
            <div className="st-formula" aria-label={bi('Selected combination', 'নির্বাচিত সমন্বয়')}>
              <span className="st-pill">{pick(style.name)}</span>
              <span className="st-plus" aria-hidden="true">
                +
              </span>
              <span className="st-pill">{pick(mood.name)}</span>
              <span className="st-plus" aria-hidden="true">
                +
              </span>
              <span className="st-pill">{pick(layout.name)}</span>
            </div>
            {activeCombo && <span className="st-recipe-tag">★ {pick(activeCombo.name)}</span>}
          </div>

          <StyleArtwork
            style={style.id}
            mood={mood.id}
            layout={layout.id}
            topic={topic.trim() || pick(DEFAULT_TOPIC)}
          />

          <p className={`st-advice ${advice.tone}`} role="status">
            {pick(advice.text)}
          </p>

          <div className="st-prompt-box">
            <div className="st-prompt-head">
              <b>{bi('Ready-to-use prompt', 'ব্যবহারের জন্য প্রম্পট')}</b>
              {lang === 'bn' && (
                <button
                  type="button"
                  className="st-lang-toggle"
                  aria-pressed={forceEnglishPrompt}
                  onClick={() => setForceEnglishPrompt((v) => !v)}
                >
                  {forceEnglishPrompt ? 'বাংলা প্রম্পট দেখুন' : 'English keywords'}
                </button>
              )}
            </div>
            <p className="office-prompt st-prompt-text">
              {promptLang === 'bn' ? (
                <>
                  “{topic.trim() || DEFAULT_TOPIC.bn}” বিষয়ের জন্য একটি <mark>{style.prompt.bn}</mark> বানাও।{' '}
                  <mark>{mood.prompt.bn}</mark> ব্যবহার করো। <mark>{layout.prompt.bn}</mark> রাখো। ছবির ভেতরে কোনো লেখা বা
                  অক্ষর দিও না।
                </>
              ) : (
                <>
                  Create a <mark>{style.prompt.en}</mark> for “{topic.trim() || DEFAULT_TOPIC.en}”. Use{' '}
                  <mark>{mood.prompt.en}</mark>. Use a <mark>{layout.prompt.en}</mark>. Do not include any text or letters in
                  the image.
                </>
              )}
            </p>
            <div className="st-keywords" aria-label={bi('Style keywords', 'স্টাইল কীওয়ার্ড')}>
              <span className="mono">{style.keyword}</span>
              <span className="mono">{mood.keyword}</span>
              <span className="mono">{layout.keyword}</span>
            </div>
          </div>

          <div className="st-copy-row">
            <CopyOfficeText text={fullPrompt} />
          </div>
        </Card>
      </div>
    </div>
  );
}
