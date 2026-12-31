import nodemailer from 'nodemailer';

// Tells a client that a reply waits for them, at most once an hour.
export function makeMailer(cfg, db, transport = cfg.smtpUrl ? nodemailer.createTransport(cfg.smtpUrl) : null) {
  if (!transport) return null;
  return {
    async waiting(user) {
      if (user.demo || !user.email) return;
      if (user.mailed_at && Date.parse(user.mailed_at) > Date.now() - 3_600_000) return;
      db.run('UPDATE users SET mailed_at = ? WHERE id = ?', new Date().toISOString(), user.id);
      await transport.sendMail({
        from: cfg.mailFrom || cfg.supportEmail, to: user.email,
        subject: 'A review reply is waiting for you',
        text: `Hello ${user.name},\n\nA customer review needs your OK before we reply.\n\nOpen: ${cfg.publicUrl}\n\n${cfg.appName}`,
      });
    },
  };
}
