// ── TOKENS
const T = {
  white:   "#FFFFFF",
  paper:   "#F7F4EE",
  ink:     "#1C1C1A",
  grey:    "#8A8680",
  greyL:   "#C8C4BC",
  border:  "#DDD9D0",
  // Brand palette — mossy green + dark red
  green:   "#4A5E35",
  greenM:  "#6B7A4A",
  greenL:  "#A8B890",
  greenPale:"#EBF0E4",
  red:     "#7A1E1E",
  redM:    "#A83030",
  redPale: "#F0E4E4",
  cream:   "#F7F4EE",
  sand:    "#E2DDD4",
};

const DISPLAY = "'Syne', sans-serif";
const BODY    = "'DM Sans', sans-serif";
const MONO    = "'DM Mono', monospace";

// ── SHARED COMPONENTS as template strings (for inline HTML)
// These are actual React component functions

function PageTitle({ title, sub }) {
  return React.createElement('div', { style: { marginBottom: 36 } },
    React.createElement('h1', {
      style: {
        fontFamily: DISPLAY, fontWeight: 800,
        fontSize: 'clamp(40px,7vw,72px)',
        lineHeight: 0.95, letterSpacing: '-0.02em',
        color: T.ink, margin: 0, textTransform: 'uppercase',
      }
    }, title),
    sub && React.createElement('p', {
      style: { color: T.grey, fontSize: 14, marginTop: 10, fontFamily: BODY, fontWeight: 400, maxWidth: 480 }
    }, sub)
  );
}

function Btn({ children, onClick, variant = 'black', small, style: sx = {} }) {
  const [hov, setHov] = React.useState(false);
  const base = {
    border: '2px solid transparent', borderRadius: 3,
    fontFamily: DISPLAY, fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontSize: small ? 11 : 13,
    padding: small ? '6px 14px' : '10px 22px',
    cursor: 'pointer', transition: 'all .14s',
    display: 'inline-flex', alignItems: 'center', gap: 6,
    ...sx,
  };
  const vars = {
    black:   { background: hov ? T.green : T.ink,   color: '#fff',   borderColor: hov ? T.green : T.ink },
    green:   { background: hov ? T.greenM : T.green, color: '#fff',  borderColor: hov ? T.greenM : T.green },
    red:     { background: hov ? T.redM : T.red,    color: '#fff',   borderColor: hov ? T.redM : T.red },
    outline: { background: 'transparent', color: hov ? T.green : T.ink, borderColor: hov ? T.green : T.border },
  };
  return React.createElement('button', {
    style: { ...base, ...vars[variant] }, onClick,
    onMouseEnter: () => setHov(true), onMouseLeave: () => setHov(false)
  }, children);
}

function Tag({ children, color }) {
  const c = color || T.green;
  return React.createElement('span', {
    style: {
      display: 'inline-block', background: c + '18', color: c,
      border: `1px solid ${c}30`, borderRadius: 2,
      fontFamily: MONO, fontSize: 10, padding: '2px 8px', letterSpacing: '0.08em',
    }
  }, children);
}

function StatusBadge({ status }) {
  const map = {
    idea:   { label: 'IDEA',       bg: T.sand,    color: T.grey },
    bozza:  { label: 'BOZZA',      bg: '#F5EDCC', color: '#8A6800' },
    pronto: { label: 'PRONTO',     bg: T.greenPale, color: T.green },
    pub:    { label: 'PUBBLICATO', bg: T.redPale, color: T.red },
  };
  const s = map[status] || map.idea;
  return React.createElement('span', {
    style: {
      background: s.bg, color: s.color, borderRadius: 2,
      fontFamily: MONO, fontSize: 10, fontWeight: 700,
      padding: '3px 8px', letterSpacing: '0.1em',
    }
  }, s.label);
}

function Card({ children, style: sx = {}, onClick, hover = true }) {
  const [h, setH] = React.useState(false);
  return React.createElement('div', {
    onClick,
    onMouseEnter: () => hover && setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: T.white, border: `1.5px solid ${h ? T.greyL : T.border}`,
      borderRadius: 4, padding: 24, transition: 'all .16s',
      boxShadow: h ? '0 6px 20px rgba(0,0,0,0.07)' : 'none',
      cursor: onClick ? 'pointer' : 'default',
      ...sx,
    }
  }, children);
}

function EmptyState({ title, sub, action }) {
  return React.createElement('div', {
    style: {
      textAlign: 'center', padding: '72px 24px',
      border: `2px dashed ${T.border}`, borderRadius: 4,
    }
  },
    React.createElement('div', {
      style: { fontFamily: DISPLAY, fontWeight: 800, fontSize: 28, textTransform: 'uppercase', color: T.greyL, marginBottom: 8 }
    }, title),
    sub && React.createElement('p', { style: { fontSize: 14, color: T.grey, marginBottom: 20 } }, sub),
    action
  );
}

function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return React.createElement('div', {
    onClick: onClose,
    style: {
      position: 'fixed', inset: 0, background: 'rgba(28,28,26,0.65)',
      backdropFilter: 'blur(6px)', zIndex: 500,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }
  },
    React.createElement('div', {
      onClick: e => e.stopPropagation(),
      style: {
        background: T.paper, borderRadius: 4,
        border: `1.5px solid ${T.border}`,
        width: '100%', maxWidth: wide ? 780 : 580,
        maxHeight: '90vh', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }
    },
      React.createElement('div', {
        style: {
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 26px', borderBottom: `1.5px solid ${T.border}`, flexShrink: 0,
        }
      },
        React.createElement('div', {
          style: { fontFamily: DISPLAY, fontWeight: 800, fontSize: 20, textTransform: 'uppercase', letterSpacing: '0.04em' }
        }, title),
        React.createElement('button', {
          onClick: onClose,
          style: {
            background: T.ink, color: '#fff', border: 'none',
            width: 28, height: 28, borderRadius: '50%',
            cursor: 'pointer', fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }
        }, '×')
      ),
      React.createElement('div', {
        style: { padding: '24px 26px', overflowY: 'auto', flex: 1 }
      }, children)
    )
  );
}

function InputF({ label, value, onChange, placeholder, type = 'text', mono }) {
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 5 } },
    label && React.createElement('label', {
      style: { fontFamily: MONO, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.grey }
    }, label),
    React.createElement('input', {
      type, value, onChange, placeholder,
      style: {
        background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 3,
        padding: '10px 13px', fontFamily: mono ? MONO : BODY,
        fontSize: 14, color: T.ink, outline: 'none', width: '100%',
      }
    })
  );
}

function TextareaF({ label, value, onChange, placeholder, rows = 5 }) {
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 5 } },
    label && React.createElement('label', {
      style: { fontFamily: MONO, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.grey }
    }, label),
    React.createElement('textarea', {
      value, onChange, placeholder, rows,
      style: {
        background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 3,
        padding: '12px 13px', fontFamily: BODY,
        fontSize: 14, color: T.ink, outline: 'none',
        width: '100%', resize: 'vertical', lineHeight: 1.7,
      }
    })
  );
}

function SelectF({ label, value, onChange, options }) {
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 5 } },
    label && React.createElement('label', {
      style: { fontFamily: MONO, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.grey }
    }, label),
    React.createElement('select', {
      value, onChange,
      style: {
        background: T.white, border: `1.5px solid ${T.border}`, borderRadius: 3,
        padding: '10px 13px', fontFamily: BODY, fontSize: 14,
        color: T.ink, outline: 'none', width: '100%', appearance: 'none', cursor: 'pointer',
      }
    },
      options.map(o => React.createElement('option', { key: o.v, value: o.v }, o.l))
    )
  );
}
