// Small helpers. Text always goes in as text, never as HTML, so a review cannot run code here.
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v);
  }
  el.append(...children.flat(9).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}
export async function api(path, method = 'GET', body) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method, headers: { 'x-app': '1', ...(body ? { 'content-type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('No internet connection. Please try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong. Please try again.'), { status: res.status });
  return data;
}
let timer;
export function toast(text, bad = false) {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.className = bad ? 'show bad' : 'show';
  clearTimeout(timer);
  timer = setTimeout(() => { el.className = ''; }, 4500);
}
// Runs a click handler once at a time and shows any problem in plain words.
export const click = (fn) => async (e) => {
  const button = e.currentTarget;
  button.disabled = true;
  try {
    await fn(e);
  } catch (err) {
    toast(err.message, true);
  } finally {
    button.disabled = false;
  }
};
export const stars = (n) => h('span', { class: 'stars', role: 'img', 'aria-label': `${n} out of 5 stars` },
  '★'.repeat(n), h('span', { class: 'off' }, '★'.repeat(5 - n)));
export function ago(date) {
  const m = Math.round((Date.now() - Date.parse(date)) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} hours ago`;
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
export const show = (...els) => document.getElementById('main').replaceChildren(...els.flat().filter(Boolean));
