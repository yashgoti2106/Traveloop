const pool = require('../config/db');

exports.getAllTrips = async (req, res) => {
  try {
    const trips = await pool.query(
      `SELECT t.*, 
        (SELECT COUNT(*) FROM stops WHERE trip_id = t.id) as stop_count
       FROM trips t WHERE user_id=$1 ORDER BY created_at DESC`,
      [req.user.id]
    );
    res.json(trips.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getTripById = async (req, res) => {
  try {
    const trip = await pool.query('SELECT * FROM trips WHERE id=$1 AND user_id=$2', [req.params.id, req.user.id]);
    if (!trip.rows.length) return res.status(404).json({ error: 'Trip not found' });
    const stops = await pool.query('SELECT * FROM stops WHERE trip_id=$1 ORDER BY order_index', [req.params.id]);
    const stopIds = stops.rows.map(s => s.id);
    let activities = [];
    if (stopIds.length) {
      activities = await pool.query(
        `SELECT * FROM activities WHERE stop_id = ANY($1::int[])`, [stopIds]
      );
      activities = activities.rows;
    }
    const budget = await pool.query('SELECT * FROM budget_breakdown WHERE trip_id=$1', [req.params.id]);
    res.json({
      ...trip.rows[0],
      stops: stops.rows.map(stop => ({
        ...stop,
        activities: activities.filter(a => a.stop_id === stop.id)
      })),
      budget: budget.rows[0] || null
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createTrip = async (req, res) => {
  const { name, description, start_date, end_date, total_budget, traveler_count, travel_style, raw_itinerary, stops, budget_breakdown } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const tripResult = await client.query(
      `INSERT INTO trips (user_id, name, description, start_date, end_date, total_budget, traveler_count, travel_style, raw_itinerary)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [req.user.id, name, description, start_date, end_date, total_budget, traveler_count || 1, travel_style || 'balanced', JSON.stringify(raw_itinerary)]
    );
    const trip = tripResult.rows[0];

    if (stops && stops.length) {
      for (let i = 0; i < stops.length; i++) {
        const s = stops[i];
        const stopResult = await client.query(
          `INSERT INTO stops (trip_id, city, country, days, estimated_stay_cost, estimated_food_cost, order_index)
           VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
          [trip.id, s.city, s.country, s.days, s.estimated_stay_cost, s.estimated_food_cost, i]
        );
        if (s.activities && s.activities.length) {
          for (const a of s.activities) {
            await client.query(
              `INSERT INTO activities (stop_id, name, category, cost, duration_hours, time_of_day)
               VALUES ($1,$2,$3,$4,$5,$6)`,
              [stopResult.rows[0].id, a.name, a.category, a.cost, a.duration_hours, a.time_of_day]
            );
          }
        }
      }
    }

    if (budget_breakdown) {
      await client.query(
        `INSERT INTO budget_breakdown (trip_id, transport, accommodation, activities, food, miscellaneous, total)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [trip.id, budget_breakdown.transport, budget_breakdown.accommodation,
         budget_breakdown.activities, budget_breakdown.food, budget_breakdown.miscellaneous || 0, budget_breakdown.total]
      );
    }

    await client.query('COMMIT');
    res.json(trip);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally { client.release(); }
};

exports.deleteTrip = async (req, res) => {
  await pool.query('DELETE FROM trips WHERE id=$1 AND user_id=$2', [req.params.id, req.user.id]);
  res.json({ success: true });
};

exports.shareTrip = async (req, res) => {
  const result = await pool.query(
    'UPDATE trips SET is_public=TRUE WHERE id=$1 AND user_id=$2 RETURNING share_token',
    [req.params.id, req.user.id]
  );
  res.json({ share_token: result.rows[0].share_token });
};

exports.getPublicTrip = async (req, res) => {
  const trip = await pool.query('SELECT * FROM trips WHERE share_token=$1 AND is_public=TRUE', [req.params.token]);
  if (!trip.rows.length) return res.status(404).json({ error: 'Trip not found or not public' });
  const stops = await pool.query('SELECT * FROM stops WHERE trip_id=$1 ORDER BY order_index', [trip.rows[0].id]);
  res.json({ ...trip.rows[0], stops: stops.rows });
};
