import test from 'node:test';
import assert from 'node:assert/strict';
import { makeAi, replyLanguage, ruleCheck, similarity } from '../src/ai.js';
import { testConfig, world } from './helpers.js';

const b = { title: 'Cafe', about: 'Coffee', phone: '98765 43210', tone: 'friendly', language: 'same' };
const r = { reviewer: 'Ravi', stars: 2, comment: 'Cold food' };

test('fixed rules catch unsafe replies', () => {
  const bad = (reply, recent = []) => assert.notEqual(ruleCheck(b, r, reply, recent), '', reply);
  bad('');
  bad('Visit www.cafe.com today');
  bad('We will give you a full refund.');
  bad('Please call 91234 56789.');
  bad('Thank you [name]!');
  bad('As an AI I am sorry.');
  bad('Mail me at a@b.co');
  bad('Thank you for coming to our cafe today!', ['Thank you for coming to our cafe today.']);
  assert.equal(ruleCheck(b, r, 'We are sorry the food was cold. Please call us on +91 98765 43210.', []), '');
});
test('similarity works for Indian languages', () => {
  assert.equal(similarity('ಧನ್ಯವಾದಗಳು ಮತ್ತೆ ಬನ್ನಿ', 'ಧನ್ಯವಾದಗಳು ಮತ್ತೆ ಬನ್ನಿ'), 1);
  assert.equal(similarity('बहुत धन्यवाद आपका', 'खाना ठंडा था माफ़ करें'), 0);
});

const ollama = (answers, seen = []) => async (url, opts) => {
  seen.push(JSON.parse(opts.body));
  return { ok: true, json: async () => ({ message: { content: JSON.stringify(answers.shift()) } }) };
};
test('rewrites when the checker says no, then passes', async () => {
  const w = world();
  const seen = [];
  const ai = makeAi(testConfig(), w.db, w.box, { fetchFn: ollama([
    { reply: 'We hired a new cook.' }, { problem: 'Invented a new cook.', ok: false },
    { reply: 'We are sorry the food was cold.' }, { problem: '', ok: true }], seen) });
  const out = await ai.makeReply(b, r, []);
  assert.deepEqual([out.ok, out.tries, out.reply], [true, 2, 'We are sorry the food was cold.']);
  assert.match(seen[2].messages[1].content, /Invented a new cook/);
});
test('gives up after 3 tries and asks the owner', async () => {
  const w = world();
  const ai = makeAi(testConfig(), w.db, w.box, { fetchFn: ollama([{ reply: 'x.com' }, { reply: 'x.com' }, { reply: 'x.com' }]) });
  assert.equal((await ai.makeReply(b, r, [])).ok, false);
});
test('mix mode: free AI writes, Claude checks', async () => {
  const w = world();
  w.db.setSetting('aiMode', 'mix');
  const calls = [];
  const claudeClient = { beta: { messages: { create: async (p) => { calls.push(p); return { stop_reason: 'end_turn', content: [{ type: 'text', text: '{"problem":"","ok":true}' }] }; } } } };
  const ai = makeAi(testConfig(), w.db, w.box, { claudeClient, fetchFn: ollama([{ reply: 'We are sorry the food was cold.' }]) });
  assert.equal((await ai.makeReply(b, r, [])).ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].output_config.format.type, 'json_schema');
});
test('reply language is worked out in code', () => {
  const at = (comment, language = 'same') => replyLanguage({ language }, { comment }).text;
  assert.match(at('ದೋಸೆ ತುಂಬಾ ಚೆನ್ನಾಗಿತ್ತು'), /^Kannada, written in Kannada/);
  assert.match(at('खाना ठंडा था'), /Devanagari/);
  assert.match(at('Khana bahut accha tha'), /^Hindi typed in English letters/);
  assert.match(at('Oota tumba chennagide'), /^Kannada typed in English letters/);
  assert.equal(at(''), 'English');
  assert.match(at('Nice place', 'hindi'), /^Hindi, written in Devanagari/);
  assert.match(ruleCheck({ ...b }, { stars: 5, comment: 'ದೋಸೆ ಚೆನ್ನಾಗಿತ್ತು' }, 'Thank you very much', []), /Kannada/);
});
test('the same sentence is not used twice', () => {
  const old = ['Thanks Ravi! We look forward to seeing you again.'];
  assert.match(ruleCheck(b, r, 'Sorry about the cold food and the wait, Asha. We look forward to seeing you again!', old), /again/);
});
