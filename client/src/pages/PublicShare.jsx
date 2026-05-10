import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

export default function PublicShare() {
  const { token } = useParams();
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/trips/public/${token}`).then(r => setTrip(r.data)).catch(() => setError('Trip not found or not public'));
  }, [token]);

  if (error) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-xl">{error}</div>;
  if (!trip) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">✈️ Traveloop</h1>
          <div className="inline-block bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm mb-6">🌐 Public Itinerary</div>
          <h2 className="text-3xl font-bold mb-2">{trip.name}</h2>
          <p className="text-white/60">{trip.start_date} → {trip.end_date} • {trip.traveler_count} traveler(s)</p>
          <div className="text-2xl font-bold text-purple-300 mt-3">₹{Number(trip.total_budget).toLocaleString()}</div>
        </div>
        <div className="space-y-4 mb-8">
          {trip.stops?.map((stop, i) => (
            <div key={i} className="bg-white/10 border border-white/10 rounded-2xl p-5">
              <h3 className="text-lg font-bold mb-1">📍 {stop.city}, {stop.country}</h3>
              <p className="text-white/60 text-sm">{stop.days} day(s)</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <p className="text-white/50 text-sm mb-4">Like this itinerary? Plan your own!</p>
          <a href="/signup" className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-xl font-semibold inline-block">🚀 Plan My Trip Free</a>
        </div>
      </div>
    </div>
  );
}
