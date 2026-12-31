import { join } from 'node:path';
import { loadConfig } from './config.js';
import { openDb } from './db.js';
import { makeBox } from './crypto.js';
import { makeGoogle } from './google.js';
import { makeDemo } from './demo.js';
import { makeAi } from './ai.js';
import { makeMailer } from './mail.js';
import { makeWorker } from './worker.js';
import { makeApp } from './web.js';

let cfg;
try {
  cfg = loadConfig();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
const db = openDb(join(cfg.dataDir, 'reviews.db'));
const box = makeBox(cfg.secret);
const google = makeGoogle(cfg, db, box);
const demo = makeDemo(db);
const googleFor = (user) => (user.demo ? demo : google);
const ai = makeAi(cfg, db, box);
const worker = makeWorker({ db, ai, googleFor, mailer: makeMailer(cfg, db) });

makeApp({ cfg, db, box, google, googleFor, worker, ai }).listen(cfg.port, cfg.host, () => {
  console.log(`${cfg.appName} is running: ${cfg.publicUrl}`);
  worker.start(cfg.pollMinutes);
});
