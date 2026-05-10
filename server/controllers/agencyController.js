const pool = require('../config/db');

exports.getAgenciesForTrip = async (req, res) => {
  try {
    const trip = await pool.query('SELECT * FROM trips WHERE id=$1', [req.params.tripId]);
    if (!trip.rows.length) return res.status(404).json({ error: 'Trip not found' });

    // Return all agencies — in real world would filter by region
    const agencies = await pool.query('SELECT * FROM agencies ORDER BY rating DESC');
    res.json(agencies.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.requestQuote = async (req, res) => {
  const { trip_id, agency_id } = req.body;
  try {
    // Get trip budget for auto-generating a mock quote
    const trip = await pool.query('SELECT * FROM trips WHERE id=$1', [trip_id]);
    const budget = parseFloat(trip.rows[0].total_budget) || 50000;
    const agency = await pool.query('SELECT * FROM agencies WHERE id=$1', [agency_id]);
    const markup = agency.rows[0].markup_percent / 100;

    const transport = Math.round(budget * 0.25);
    const hotel = Math.round(budget * 0.30);
    const localTransport = Math.round(budget * 0.10);
    const activities = Math.round(budget * 0.15);
    const fee = Math.round(budget * markup);
    const total = transport + hotel + localTransport + activities + fee;

    const result = await pool.query(
      `INSERT INTO agency_quotes (trip_id, agency_id, transport_cost, hotel_cost, transport_local_cost, activity_cost, agency_fee, total_quote, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'sent') RETURNING *`,
      [trip_id, agency_id, transport, hotel, localTransport, activities, fee, total]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
