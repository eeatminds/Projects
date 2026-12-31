import { ago, api, click, h, show, stars, toast } from './lib.js';

const MODES = [
  ['smart', 'Smart', 'Good reviews (4 and 5 stars) get a reply by themselves. For 1, 2 and 3 stars we ask you first.', 'Best for most'],
  ['ask', 'Ask me every time', 'Nothing is posted until you press Post.'],
  ['auto', 'Fully automatic', 'Every review gets a reply by itself, even 1 star. We ask you only when our checker is not sure.'],
];
const LANGUAGES = [['same', "Customer's language"], ['english', 'English'], ['hindi', 'Hindi'], ['kannada', 'Kannada'],
  ['tamil', 'Tamil'], ['telugu', 'Telugu'], ['marathi', 'Marathi'], ['malayalam', 'Malayalam'], ['bengali', 'Bengali'], ['gujarati', 'Gujarati']];

let state;
let page = 'home';
let refreshTimer;
let lastReviews = '';

async function load() {
  state = await api('/state');
  document.title = state.appName;
  document.getElementById('brand').textContent = state.appName;
  document.getElementById('nav').replaceChildren(...(state.user ? [
    h('button', { class: 'link', onclick: () => go('home') }, 'Reviews'),
    h('button', { class: 'link', onclick: () => go('account') }, 'Account')] : []));
}
async function go(next, ...args) {
  clearTimeout(refreshTimer);
  page = next;
  lastReviews = '';
  try {
    await load();
    if (!state.user) return welcome();
    if (state.user.blocked) return show(h('h1', {}, 'Your account is paused'), h('p', {}, 'Please contact us to start again.'));
    if (page === 'home' && !state.businesses.length) page = 'choose';
    await { home, choose, setup, account }[page](...args);
    window.scrollTo(0, 0);
  } catch (e) {
    toast(e.message, true);
  }
}
const steps = (n) => h('p', { class: 'steps' }, `Step ${n} of 3`);

function welcome() {
  const problem = new URLSearchParams(location.search).get('signin');
  show(h('section', { class: 'hero' },
    h('h1', {}, 'Every Google review gets a good reply'),
    h('p', { class: 'lead' }, 'Sign in, choose your business and turn it on. We write the replies for you.'),
    problem === 'permission' && h('p', { class: 'notice bad' }, 'We need your permission to manage your Business Profile. Sign in again and tick that box on the Google page.'),
    problem === 'failed' && h('p', { class: 'notice bad' }, 'Google sign-in did not finish. Please try again.'),
    state.googleReady && h('a', { class: 'button big', href: '/auth/google' }, 'Sign in with Google'),
    state.demoMode && h('button', { class: state.googleReady ? 'big quiet' : 'big', onclick: click(async () => { await api('/demo', 'POST'); await go('home'); }) }, 'Try the demo'),
    !state.googleReady && !state.demoMode && h('p', { class: 'notice' }, 'Sign-in is not ready yet. Please come back soon.')),
  h('section', { class: 'example' },
    h('div', { class: 'bubble' }, stars(5), h('p', {}, 'Best filter coffee in the area! Staff were so polite.')),
    h('div', { class: 'bubble mine' }, h('b', {}, 'Reply from the owner'), h('p', {}, 'Thank you so much! We are happy you enjoyed our filter coffee, and your kind words will make our team smile. See you again soon!'))));
}

async function choose() {
  show(steps(1), h('h1', {}, 'Choose your business'), h('p', {}, 'Looking for your businesses on Google...'));
  const list = await api('/google-businesses');
  if (page !== 'choose') return;
  const have = state.businesses.length;
  if (!list.length) {
    return show(h('h1', {}, 'No business found'),
      h('p', {}, 'This Google account does not manage any business on Google. Sign in with the Google account you use for your Business Profile.'),
      h('button', { onclick: click(logout) }, 'Use another account'));
  }
  const boxes = list.map((b) => ({ b, input: h('input', { type: 'checkbox', checked: list.length === 1 }) }));
  show(steps(1), h('h1', {}, 'Choose your business'), h('p', {}, 'Tick each business that should get replies.'),
    boxes.map(({ b, input }) => h('label', { class: 'pick' }, input, h('span', {}, h('b', {}, b.title), h('small', {}, b.address)))),
    h('button', { class: 'big', onclick: click(async () => {
      const names = boxes.filter((x) => x.input.checked).map((x) => x.b.name);
      if (!names.length) throw new Error('Please tick at least one business.');
      await api('/businesses', 'POST', { names });
      await load();
      const next = state.businesses.find((b) => !b.about);
      await (next ? go('setup', next.id) : go('home'));
    }) }, 'Next'),
    have > 0 && h('button', { class: 'quiet', onclick: () => go('home') }, 'Back'));
}

function setup(id) {
  const b = state.businesses.find((x) => x.id === id);
  const first = !b.agreed;
  const about = h('textarea', { rows: 3, maxLength: 600, placeholder: 'Example: South Indian breakfast place. Famous for masala dosa and filter coffee. Open 7 am to 10 pm.' });
  about.value = b.about;
  const phone = h('input', { type: 'tel', maxLength: 20, placeholder: 'Example: 98765 43210', value: b.phone });
  const language = h('select', {}, LANGUAGES.map(([v, t]) => h('option', { value: v, selected: v === b.language }, t)));
  const radio = (name, value, now, title, text, tag) => h('label', { class: 'pick' },
    h('input', { type: 'radio', name, value, checked: value === now }),
    h('span', {}, h('b', {}, title, tag && h('em', {}, tag)), text && h('small', {}, text)));
  const agree = h('input', { type: 'checkbox' });
  const picked = (name) => document.querySelector(`input[name=${name}]:checked`).value;
  const save = () => api(`/businesses/${id}`, 'PATCH', {
    about: about.value, phone: phone.value, language: language.value, tone: picked('tone'), mode: picked('mode'),
  });
  show(first && steps(2), h('h1', {}, b.title),
    h('label', { class: 'field' }, h('b', {}, 'What does your business do?'), about),
    h('fieldset', {}, h('legend', {}, 'How should we sound?'), h('div', { class: 'two' },
      radio('tone', 'friendly', b.tone, 'Friendly'), radio('tone', 'formal', b.tone, 'Formal'))),
    h('label', { class: 'field' }, h('b', {}, 'Reply in which language?'), language),
    h('label', { class: 'field' }, h('b', {}, 'Phone number for unhappy customers'), phone, h('small', {}, 'We add it to replies for 1, 2 and 3 stars. You can leave it empty.')),
    h('fieldset', {}, h('legend', {}, first ? 'Step 3 of 3: How should we post?' : 'How should we post?'),
      MODES.map(([v, t, d, tag]) => radio('mode', v, b.mode, t, d, tag))),
    first && h('label', { class: 'pick agree' }, agree, h('span', {}, `I manage this business, and I allow ${state.appName} to post replies in its name in the way I chose above.`)),
    first
      ? h('button', { class: 'big', onclick: click(async () => {
        if (!about.value.trim()) { about.focus(); throw new Error('Please tell us what your business does.'); }
        if (!agree.checked) { agree.focus(); throw new Error('Please tick the box to allow replies in your name.'); }
        await save();
        await api(`/businesses/${id}/power`, 'POST', { on: true, agree: true });
        toast('Auto reply is on');
        await load();
        const next = state.businesses.find((x) => !x.about);
        await (next ? go('setup', next.id) : go('home'));
      }) }, 'Turn on auto reply')
      : h('button', { class: 'big', onclick: click(async () => { await save(); toast('Saved'); await go('home'); }) }, 'Save'),
    h('button', { class: 'quiet', onclick: () => go('home') }, first ? 'Do this later' : 'Back'),
    h('button', { class: 'quiet danger', onclick: click(async () => {
      if (!confirm(`Remove ${b.title}? Replies already on Google will stay there.`)) return;
      await api(`/businesses/${id}`, 'DELETE');
      await go('home');
    }) }, 'Remove this business'));
}

function shopCard(b) {
  const mode = MODES.find(([v]) => v === b.mode)[1];
  return h('div', { class: 'shop' },
    h('div', {}, h('b', {}, b.title), h('small', {}, b.enabled
      ? b.error ? 'We cannot reach Google right now. We will keep trying.' : `${mode}. Last checked ${b.checkedAt ? ago(b.checkedAt) : 'soon'}.`
      : 'Auto reply is off')),
    h('button', { class: 'quiet small', onclick: () => go('setup', b.id) }, 'Change'),
    h('button', { class: 'switch', role: 'switch', 'aria-checked': String(b.enabled), 'aria-label': `Auto reply for ${b.title}`, onclick: click(async () => {
      if (!b.enabled && !b.agreed) return go('setup', b.id);
      await api(`/businesses/${b.id}/power`, 'POST', { on: !b.enabled });
      toast(b.enabled ? 'Auto reply is off' : 'Auto reply is on');
      await go('home');
    }) }));
}
const reviewHead = (r) => h('div', { class: 'who' }, stars(r.stars), h('b', {}, r.reviewer || 'Google user'), h('small', {}, `${r.title}, ${ago(r.reviewAt)}`));
const words = (r) => h('p', { class: r.comment ? 'said' : 'said none' }, r.comment || 'Only stars, no words');

function waitingCard(r) {
  const box = h('textarea', { rows: 4, 'aria-label': 'Your reply' });
  box.value = r.reply;
  const act = (what, text, body) => click(async () => { await api(`/reviews/${r.id}/${what}`, 'POST', body?.() ?? {}); toast(text); lastReviews = ''; await reviews(); });
  return h('article', { 'data-id': r.id }, reviewHead(r), words(r), r.note && h('p', { class: 'notice' }, r.note),
    h('label', { class: 'field' }, h('b', {}, 'Our reply (you can change it)'), box),
    h('div', { class: 'row' },
      h('button', { onclick: act('post', 'We are posting your reply', () => ({ reply: box.value })) }, 'Post'),
      h('button', { class: 'quiet', onclick: act('rewrite', 'Writing a new reply') }, 'Write again'),
      h('button', { class: 'quiet', onclick: act('skip', 'No reply will be sent') }, 'No reply')));
}
function demoBox() {
  const on = state.businesses.filter((b) => b.enabled);
  if (!state.user.demo || !on.length) return null;
  let n = 5;
  const text = h('textarea', { rows: 2, placeholder: 'Write any review here, in any language', 'aria-label': 'Test review' });
  const pick = h('div', { class: 'starpick' });
  const draw = () => pick.replaceChildren(...[1, 2, 3, 4, 5].map((i) => h('button', {
    class: i <= n ? 'star on' : 'star', 'aria-label': `${i} stars`, 'aria-pressed': String(i === n), onclick: () => { n = i; draw(); } }, '★')));
  draw();
  return h('section', { class: 'demo' }, h('h2', {}, 'Demo: act like a customer'), pick, text,
    h('button', { onclick: click(async () => {
      await api(`/businesses/${on[0].id}/demo-review`, 'POST', { stars: n, comment: text.value });
      text.value = '';
      toast('Review sent. Watch the reply appear below.');
      lastReviews = '';
      await reviews();
    }) }, `Leave a review for ${on[0].title}`));
}
async function reviews() {
  clearTimeout(refreshTimer);
  const data = await api('/reviews');
  if (page !== 'home') return;
  const now = JSON.stringify(data);
  const list = document.getElementById('list');
  // Do not redraw while the owner is typing in a reply.
  const typing = list.contains(document.activeElement) && document.activeElement.tagName === 'TEXTAREA';
  if (now !== lastReviews && !typing) {
    lastReviews = now;
    const nothing = !data.waiting.length && !data.working.length && !data.sent.length;
    list.replaceChildren(...[
      data.waiting.length > 0 && h('section', {}, h('h2', {}, `Waiting for you (${data.waiting.length})`), data.waiting.map(waitingCard)),
      data.working.length > 0 && h('section', {}, h('h2', {}, `Working on it (${data.working.length})`),
        data.working.map((r) => h('article', { class: 'slim' }, reviewHead(r), words(r), h('small', { class: 'busy' }, r.note || (r.status === 'ready' ? 'Posting the reply...' : 'Writing a reply. This can take a few minutes.'))))),
      nothing && h('section', { class: 'empty' }, h('h2', {}, 'No new reviews'), h('p', {}, 'When a customer leaves a review, it will show here.')),
      data.sent.length > 0 && h('section', {}, h('h2', {}, 'Replies sent'), h('p', { class: 'hint' }, 'From the last 30 days'),
        data.sent.map((r) => h('article', { class: 'slim' }, reviewHead(r), words(r),
          h('div', { class: 'reply' }, h('b', {}, r.approvedBy === 'auto' ? 'Sent automatically' : 'Sent by you'), h('p', {}, r.reply))))),
    ].filter(Boolean));
  }
  refreshTimer = setTimeout(() => reviews().catch(() => { refreshTimer = setTimeout(reviews, 15000); }), data.working.length ? 3000 : 15000);
}
async function home() {
  const u = state.user;
  show(h('h1', {}, 'Your reviews'),
    u.needsReconnect && h('div', { class: 'notice bad' }, h('p', {}, 'Google has signed us out, so replies have stopped.'), h('a', { class: 'button', href: '/auth/google' }, 'Sign in with Google again')),
    !u.active && h('p', { class: 'notice bad' }, `Your plan has ended, so replies have stopped. ${state.support ? `Write to ${state.support} to continue.` : 'Please contact us to continue.'}`),
    h('section', { class: 'shops' }, state.businesses.map(shopCard),
      h('button', { class: 'link', onclick: () => go('choose') }, 'Add another business')),
    demoBox(), h('div', { id: 'list' }));
  await reviews();
}

async function logout() {
  await api('/logout', 'POST');
  await go('home');
}
function account() {
  const u = state.user;
  show(h('h1', {}, 'Account'),
    h('p', {}, u.demo ? 'You are using the demo.' : `${u.name}, ${u.email}`),
    !u.demo && h('p', {}, `Your plan runs until ${new Date(u.paidUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.`),
    state.support && h('p', {}, `Need help? Write to ${state.support}`),
    h('button', { onclick: click(logout) }, 'Sign out'),
    h('button', { class: 'quiet danger', onclick: click(async () => {
      if (!confirm('Delete your account? Auto reply will stop and your data here will be deleted. Replies already on Google will stay.')) return;
      await api('/account', 'DELETE');
      toast('Your account is deleted');
      await go('home');
    }) }, u.demo ? 'Delete this demo' : 'Disconnect Google and delete my account'));
}
go('home');
