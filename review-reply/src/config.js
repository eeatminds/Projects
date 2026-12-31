import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

export function loadConfig(env = process.env) {
  const googleReady = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
  const cfg = {
    appName: env.APP_NAME || 'Review Reply',
    company: env.COMPANY_NAME || 'Your Company',
    supportEmail: env.SUPPORT_EMAIL || '',
    publicUrl: (env.PUBLIC_URL || 'http://localhost:3100').replace(/\/+$/, ''),
    port: Number(env.PORT || 3100),
    host: env.HOST || '0.0.0.0',
    adminPassword: env.ADMIN_PASSWORD || '',
    secret: env.APP_SECRET || '',
    googleClientId: env.GOOGLE_CLIENT_ID || '',
    googleClientSecret: env.GOOGLE_CLIENT_SECRET || '',
    googleReady,
    demoMode: env.DEMO_MODE ? env.DEMO_MODE === 'true' : !googleReady,
    ollamaUrl: (env.OLLAMA_URL || 'http://127.0.0.1:11434').replace(/\/+$/, ''),
    ollamaModel: env.OLLAMA_MODEL || 'gemma4:12b',
    pollMinutes: Math.max(1, Number(env.POLL_MINUTES) || 5),
    trialDays: env.TRIAL_DAYS === undefined || env.TRIAL_DAYS === '' ? 14 : Number(env.TRIAL_DAYS),
    smtpUrl: env.SMTP_URL || '',
    mailFrom: env.MAIL_FROM || '',
    dataDir: env.DATA_DIR || 'data',
  };
  const problems = [];
  if (cfg.adminPassword.length < 10) problems.push('ADMIN_PASSWORD must be 10 letters or more');
  if (cfg.secret.length < 32) problems.push('APP_SECRET must be 32 letters or more');
  if (!Number.isFinite(cfg.trialDays) || cfg.trialDays < 0) problems.push('TRIAL_DAYS must be a number');
  if (problems.length) throw new Error(`Please fix the .env file: ${problems.join('; ')}.`);
  return cfg;
}
