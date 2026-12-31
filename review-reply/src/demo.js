// Pretend Google for demo accounts: same functions as google.js, nothing leaves this server.
const SHOPS = [
  { name: 'accounts/demo/locations/cafe', title: 'Sunrise Cafe', address: 'MG Road, Bengaluru' },
  { name: 'accounts/demo/locations/salon', title: 'Glow Salon', address: 'Jayanagar, Bengaluru' },
];
const SAMPLES = {
  cafe: [
    ['Ananya Rao', 5, 'Best filter coffee in the area! The staff were so polite and quick.', 2],
    ['Rahul M', 2, 'Waited 40 minutes for a dosa and it came cold. Very disappointed.', 5],
    ['Imran', 5, 'Khana bahut accha tha, especially masala dosa. Phir aayenge!', 26],
    ['Deepa K', 4, '', 50],
  ],
  salon: [
    ['Sneha', 5, 'Loved my haircut, Priya understood exactly what I wanted.', 3],
    ['Kavya S', 1, 'My appointment was at 5 but they took me at 6:15. No apology.', 7],
    ['Megha', 4, 'Nice place and clean. Parking is a bit hard.', 30],
  ],
};

export function makeDemo(db) {
  const withReply = (r) => ({
    ...r, reply: db.get('SELECT comment FROM demo_replies WHERE google_name = ?', r.name)?.comment || '',
  });
  const mine = (user, businessName) => {
    const shop = businessName.split('/').at(-1);
    const base = Date.parse(user.created_at);
    return SAMPLES[shop].map(([reviewer, stars, comment, hoursAgo], i) => {
      const at = new Date(base - hoursAgo * 3_600_000).toISOString();
      return { name: `${businessName}/reviews/${user.id}-${i}`, reviewer, stars, comment, createdAt: at, updatedAt: at };
    });
  };
  return {
    listBusinesses: async () => SHOPS,
    listReviews: async (user, businessName) => mine(user, businessName).map(withReply),
    getReview: async (user, name) => withReply({ name }),
    async postReply(user, name, comment) {
      db.run('INSERT OR REPLACE INTO demo_replies VALUES (?, ?)', name, comment);
    },
    revoke: async () => {},
    forget: () => {},
  };
}
