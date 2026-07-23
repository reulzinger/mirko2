export async function onRequest({ request, env, next }) {
  if (env.DB) {
    try {
      await env.DB.exec(`
        CREATE TABLE IF NOT EXISTS reservations (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          persons INTEGER NOT NULL,
          date TEXT NOT NULL,
          time TEXT DEFAULT '',
          name TEXT NOT NULL,
          phone TEXT DEFAULT '',
          notes TEXT DEFAULT '',
          status TEXT DEFAULT 'neu',
          created_at TEXT DEFAULT (datetime('now', '+2 hours'))
        );
      `)
    } catch (e) {
      console.error('DB init error:', e)
    }
  }
  return next()
}
