import { api, click, h, show, toast } from './lib.js';

function login() {
  const pass = h('input', { type: 'password', autocomplete: 'current-password', 'aria-label': 'Password' });
  show(h('form', { class: 'narrow', onsubmit: async (e) => {
    e.preventDefault();
    try {
      await api('/admin/login', 'POST', { password: pass.value });
      await load();
    } catch (err) {
      toast(err.message, true);
    }
  } }, h('h1', {}, 'Admin'), h('label', { class: 'field' }, h('b', {}, 'Password'), pass), h('button', { class: 'big' }, 'Log in')));
}
const line = (ok, text) => h('li', { class: ok ? 'good' : 'todo' }, `${ok ? 'Ready' : 'To do'}: ${text}`);

function aiBox(ai) {
  const choice = (v, title, text) => h('label', { class: 'pick' }, h('input', { type: 'radio', name: 'ai', value: v, checked: ai.mode === v }),
    h('span', {}, h('b', {}, title), h('small', {}, text)));
  const key = h('input', { type: 'password', autocomplete: 'off', placeholder: ai.hasKey ? 'A key is saved. Paste here to replace it.' : 'Paste your Claude API key' });
  const model = h('select', {}, ai.claudeModels.map((m) => h('option', { value: m, selected: m === ai.claudeModel }, m)));
  const comment = h('textarea', { rows: 2, placeholder: 'Type a test review' });
  const star = h('select', {}, [5, 4, 3, 2, 1].map((n) => h('option', { value: String(n) }, `${n} stars`)));
  const result = h('div');
  const save = (removeKey) => click(async () => {
    const mode = removeKey ? 'free' : document.querySelector('input[name=ai]:checked').value;
    await api('/admin/ai', 'PUT', { mode, claudeModel: model.value, claudeKey: key.value, removeKey });
    toast('Saved');
    await load();
  });
  return h('section', {}, h('h2', {}, 'AI'),
    choice('free', 'Free AI', `${ai.freeModel} on this server. No cost per reply.`),
    choice('mix', 'Free AI writes, Claude checks', 'Low cost. Needs a Claude key.'),
    choice('claude', 'Claude writes and checks', 'Best quality. Needs a Claude key.'),
    h('label', { class: 'field' }, h('b', {}, 'Claude key'), key), h('label', { class: 'field' }, h('b', {}, 'Claude model'), model),
    h('div', { class: 'row' }, h('button', { onclick: save(false) }, 'Save'),
      ai.hasKey && h('button', { class: 'quiet danger', onclick: save(true) }, 'Remove key')),
    h('h2', {}, 'Test the AI'), star, comment,
    h('button', { class: 'quiet', onclick: click(async () => {
      result.replaceChildren(h('p', { class: 'busy' }, 'Writing and checking...'));
      try {
        const r = await api('/admin/test', 'POST', { stars: Number(star.value), comment: comment.value });
        result.replaceChildren(h('div', { class: 'reply' }, h('b', {}, r.ok ? 'Passed the check' : `Would ask the owner: ${r.problem}`), h('p', {}, r.reply), h('small', {}, `${r.seconds} seconds, ${r.tries} tries`)));
      } catch (e) {
        result.replaceChildren();
        throw e;
      }
    }) }, 'Test'), result);
}
function clientRow(c) {
  const date = h('input', { type: 'date', value: c.paidUntil.slice(0, 10), 'aria-label': `Plan end date for ${c.name}` });
  const change = (body, text) => click(async () => { await api(`/admin/clients/${c.id}`, 'PATCH', body()); toast(text); await load(); });
  const status = c.blocked ? 'Paused' : c.paidUntil < new Date().toISOString() ? 'Plan ended' : c.needsReconnect ? 'Must sign in again' : c.error ? 'Google problem' : 'OK';
  return h('tr', {}, h('td', {}, h('b', {}, c.name), h('small', {}, c.email)),
    h('td', { title: c.error || '' }, status), h('td', {}, `${c.turnedOn} of ${c.businesses}`), h('td', {}, String(c.sent)), h('td', {}, String(c.waiting)),
    h('td', {}, h('div', { class: 'row' }, date, h('button', { class: 'small', onclick: change(() => ({ paidUntil: date.value }), 'Plan date saved') }, 'Save'))),
    h('td', {}, h('button', { class: 'quiet small', onclick: change(() => ({ blocked: !c.blocked }), 'Saved') }, c.blocked ? 'Start again' : 'Pause')));
}
async function load() {
  let d;
  try {
    d = await api('/admin/overview');
  } catch (e) {
    if (e.status === 401) return login();
    return toast(e.message, true);
  }
  document.getElementById('nav').replaceChildren(h('button', { class: 'link', onclick: click(async () => { await api('/logout', 'POST'); login(); }) }, 'Log out'));
  show(h('h1', {}, d.appName),
    h('ul', { class: 'checks' }, line(d.ai.freeStatus === 'ready', `free AI (${d.ai.freeStatus})`), line(d.googleReady, 'Google sign-in keys'), line(d.emailReady, 'email alerts to clients')),
    h('section', {}, h('h2', {}, `Clients (${d.clients.length})`), d.clients.length
      ? h('div', { class: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, ['Client', 'Status', 'Turned on', 'Sent, 30 days', 'Waiting', 'Plan until', ''].map((t) => h('th', {}, t)))), h('tbody', {}, d.clients.map(clientRow))))
      : h('p', { class: 'empty' }, 'No clients yet. They appear here after they sign in with Google.')),
    aiBox(d.ai));
}
load();
