import {
  normalizeHex, hexToRgb, rgbToHex, rgbToHsv, hsvToRgb, inkFor, formats, scale, harmonies, contrast,
  type HSV,
} from '../lib/color';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const app = $('app');
const hexInput = $<HTMLInputElement>('hex');
const sv = $('sv');
const knob = $('svKnob');
const hue = $<HTMLInputElement>('hue');
const toast = $('toast');
const historyEl = $('history');
const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

const HISTORY_KEY = 'hcp:history';
const T = JSON.parse(app.dataset.i18n || '{}') as Record<string, string>;
const fill = (s: string, x: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(x[k] ?? ''));
let state: HSV = rgbToHsv(hexToRgb(hexInput.value));
let current = hexInput.value.toUpperCase();

function grade(c: number) {
  return c >= 7 ? 'AAA' : c >= 4.5 ? 'AA' : c >= 3 ? T.aaLarge : T.fails;
}

function swatch(h: string) {
  const li = document.createElement('li');
  const b = document.createElement('button');
  b.type = 'button';
  b.style.setProperty('--s', h);
  b.dataset.pick = h;
  const s = document.createElement('span');
  s.textContent = h;
  b.append(s);
  li.append(b);
  return li;
}

function render(opts: { fromInput?: boolean; fromHsv?: boolean } = {}) {
  const rgb = hexToRgb(current);
  if (!opts.fromHsv) state = { ...rgbToHsv(rgb), h: rgbToHsv(rgb).s === 0 ? state.h : rgbToHsv(rgb).h };

  app.style.setProperty('--c', current);
  app.style.setProperty('--ink', inkFor(rgb));
  app.style.setProperty('--hue', String(Math.round(state.h)));
  themeMeta?.setAttribute('content', current);
  if (!opts.fromInput) hexInput.value = current;
  hexInput.removeAttribute('aria-invalid');

  hue.value = String(Math.round(state.h));
  knob.style.left = `${state.s * 100}%`;
  knob.style.top = `${(1 - state.v) * 100}%`;
  sv.setAttribute('aria-valuetext', fill(T.svValue, { s: Math.round(state.s * 100), v: Math.round(state.v * 100) }));

  const f = formats(current);
  document.querySelectorAll<HTMLOutputElement>('[data-fmt]').forEach((o) => {
    o.value = f[o.dataset.fmt as keyof typeof f];
  });

  const shades = $('shades');
  shades.replaceChildren(...scale(current).map(swatch));
  const closest = [...shades.querySelectorAll('button')].reduce<[HTMLButtonElement | null, number]>(
    (best, b) => {
      const d = contrast(hexToRgb(b.dataset.pick!), rgb);
      return d < best[1] ? [b, d] : best;
    },
    [null, Infinity],
  )[0];
  closest?.setAttribute('aria-current', 'true');

  const harm = harmonies(current);
  document.querySelectorAll<HTMLElement>('[data-harmony]').forEach((ul) => {
    ul.replaceChildren(...harm[ul.dataset.harmony as keyof typeof harm].map(swatch));
  });

  const cw = contrast(rgb, { r: 255, g: 255, b: 255 });
  const cb = contrast(rgb, { r: 0, g: 0, b: 0 });
  $('cw').textContent = `${cw.toFixed(2)}:1`;
  $('cb').textContent = `${cb.toFixed(2)}:1`;
  const setGrade = (el: HTMLElement, c: number) => {
    el.textContent = grade(c);
    el.toggleAttribute('data-fail', c < 3);
  };
  setGrade($('cwg'), cw);
  setGrade($('cbg'), cb);

  history.replaceState(null, '', `#${current.slice(1)}`);
  document.querySelectorAll<HTMLAnchorElement>('[data-locale-link]').forEach((a) => {
    a.hash = current.slice(1);
  });
}

function setHex(hex: string, opts: { fromInput?: boolean } = {}) {
  current = hex;
  render(opts);
}

function setHsv(next: Partial<HSV>) {
  state = { ...state, ...next };
  current = rgbToHex(hsvToRgb(state));
  render({ fromHsv: true });
}

/* ---- HEX input ---- */
hexInput.addEventListener('input', () => {
  const hex = normalizeHex(hexInput.value);
  if (hex) setHex(hex, { fromInput: true });
  else hexInput.setAttribute('aria-invalid', 'true');
});
hexInput.addEventListener('blur', () => (hexInput.value = current));
hexInput.addEventListener('paste', (e) => {
  const text = e.clipboardData?.getData('text') ?? '';
  const hex = normalizeHex(text);
  if (hex) {
    e.preventDefault();
    setHex(hex);
  }
});

/* ---- SV square ---- */
function svFromPointer(e: PointerEvent) {
  const r = sv.getBoundingClientRect();
  const s = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  const v = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  setHsv({ s, v });
}
sv.addEventListener('pointerdown', (e) => {
  sv.setPointerCapture(e.pointerId);
  svFromPointer(e);
});
sv.addEventListener('pointermove', (e) => {
  if (sv.hasPointerCapture(e.pointerId)) svFromPointer(e);
});
sv.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 0.1 : 0.01;
  const moves: Record<string, Partial<HSV>> = {
    ArrowLeft: { s: Math.max(0, state.s - step) },
    ArrowRight: { s: Math.min(1, state.s + step) },
    ArrowUp: { v: Math.min(1, state.v + step) },
    ArrowDown: { v: Math.max(0, state.v - step) },
  };
  if (moves[e.key]) {
    e.preventDefault();
    setHsv(moves[e.key]);
  }
});

hue.addEventListener('input', () => setHsv({ h: Number(hue.value) }));

/* ---- Swatch clicks ---- */
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-pick]');
  if (b?.dataset.pick) {
    setHex(b.dataset.pick);
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
});

/* ---- Copy + history ---- */
let toastTimer = 0;
function say(msg: string) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1400);
}

function loadHistory(): string[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}
function renderHistory() {
  const list = loadHistory();
  if (list.length) historyEl.replaceChildren(...list.map(swatch));
}
function remember(hex: string) {
  const list = [hex, ...loadHistory().filter((h) => h !== hex)].slice(0, 12);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  renderHistory();
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    say(fill(T.copied, { x: text }));
    remember(current);
  } catch {
    say(T.copyBlocked);
  }
}

$('copyHex').addEventListener('click', () => copy(current));
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) =>
  b.addEventListener('click', () => copy(formats(current)[b.dataset.copy as keyof ReturnType<typeof formats>])),
);

/* ---- Random + eyedropper ---- */
$('random').addEventListener('click', () => {
  setHsv({ h: Math.random() * 360, s: 0.45 + Math.random() * 0.5, v: 0.55 + Math.random() * 0.45 });
});

const eyedrop = $<HTMLButtonElement>('eyedrop');
type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> };
const ED = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
if (!ED) eyedrop.hidden = true;
eyedrop.addEventListener('click', async () => {
  if (!ED) return;
  try {
    const { sRGBHex } = await new ED().open();
    const hex = normalizeHex(sRGBHex);
    if (hex) setHex(hex);
  } catch {
    /* user cancelled */
  }
});

/* ---- Language menu: close on outside click / Escape ---- */
const langMenu = document.querySelector<HTMLDetailsElement>('details.lang');
document.addEventListener('click', (e) => {
  if (langMenu?.open && !langMenu.contains(e.target as Node)) langMenu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && langMenu?.open) {
    langMenu.open = false;
    langMenu.querySelector('summary')?.focus();
  }
});

/* ---- Boot ---- */
const fromHash = normalizeHex(location.hash.slice(1));
if (fromHash) current = fromHash;
render();
renderHistory();
