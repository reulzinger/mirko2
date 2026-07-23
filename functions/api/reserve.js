export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json()
    const { persons, date, time, name, phone, notes } = body

    if (!persons || !date || !name) {
      return new Response(
        JSON.stringify({ error: 'Bitte alle Pflichtfelder ausfüllen' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const result = await env.DB.prepare(
      `INSERT INTO reservations (persons, date, time, name, phone, notes)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(parseInt(persons), date, time || '', name, phone || '', notes || '').run()

    return new Response(
      JSON.stringify({ success: true, id: result.meta.last_row_id }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    console.error('Reservation error:', err)
    return new Response(
      JSON.stringify({ error: 'Fehler beim Speichern' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
