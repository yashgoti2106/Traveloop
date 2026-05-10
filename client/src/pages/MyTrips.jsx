import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function MyTrips() {
  const [trips, setTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { api.get('/trips').then(r => setTrips(r.data)); }, []);

  const deleteTrip = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this trip?')) return;
    await api.delete(`/trips/${id}`);
    setTrips(trips.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button onClick={() => navigate('/')} className="text-2xl font-bold">✈️ Traveloop</button>
        <button onClick={() => navigate('/plan')} className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-xl font-semibold">+ New Trip</button>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-8">My Trips</h2>
        {trips.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🗺️</div>
            <p className="text-white/60 text-lg mb-6">No trips yet. Start planning!</p>
            <button onClick={() => navigate('/plan')} className="bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-xl font-semibold">Plan Your First Trip</button>
          </div>
        ) : (
          <div className="grid gap-4">
            {trips.map(trip => (
              <div key={trip.id} onClick={() => navigate(`/trip/${trip.id}`)}
                className="bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl p-6 cursor-pointer transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{trip.name}</h3>
                    <p className="text-white/60 text-sm mb-3">{trip.start_date} → {trip.end_date} • {trip.stop_count} cities • {trip.traveler_count} traveler(s)</p>
                    <div className="flex gap-3">
                      <span className="bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full text-sm">Budget: ₹{Number(trip.total_budget).toLocaleString()}</span>
                      {trip.is_public && <span className="bg-green-500/30 text-green-200 px-3 py-1 rounded-full text-sm">🌐 Public</span>}
                    </div>
                  </div>
                  <button onClick={e => deleteTrip(trip.id, e)} className="text-red-400 hover:text-red-300 p-2">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
