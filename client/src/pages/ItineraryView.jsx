import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function ItineraryView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);

  useEffect(() => { api.get(`/trips/${id}`).then(r => setTrip(r.data)); }, [id]);

  const handleShare = async () => {
    const res = await api.patch(`/trips/${id}/share`);
    const url = `${window.location.origin}/share/${res.data.share_token}`;
    navigator.clipboard.writeText(url);
    alert(`Public link copied!\n${url}`);
  };

  if (!trip) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-xl">Loading trip...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button onClick={() => navigate('/my-trips')} className="text-white/60 hover:text-white">← My Trips</button>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/trip/${id}/budget`)} className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm">💰 Budget</button>
          <button onClick={() => navigate(`/trip/${id}/agencies`)} className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-xl text-sm font-semibold">🏢 Find Agency</button>
          <button onClick={handleShare} className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm">🔗 Share</button>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">{trip.name}</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="bg-white/10 px-3 py-1 rounded-full">📅 {trip.start_date} → {trip.end_date}</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">👥 {trip.traveler_count} traveler(s)</span>
            <span className="bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full">💰 ₹{Number(trip.total_budget).toLocaleString()}</span>
            <span className="bg-white/10 px-3 py-1 rounded-full capitalize">🎯 {trip.travel_style}</span>
          </div>
        </div>
        <div className="space-y-6">
          {trip.stops?.map((stop) => (
            <div key={stop.id} className="bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
              <div className="bg-purple-600/40 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">📍 {stop.city}, {stop.country}</h3>
                  <p className="text-white/70 text-sm">{stop.days} day(s) stay</p>
                </div>
                <div className="text-right text-sm text-white/70">
                  <div>Stay: ₹{Number(stop.estimated_stay_cost).toLocaleString()}</div>
                  <div>Food: ₹{Number(stop.estimated_food_cost).toLocaleString()}</div>
                </div>
              </div>
              <div className="p-4 space-y-2">
                {stop.activities?.length > 0 ? stop.activities.map(act => (
                  <div key={act.id} className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{act.category === 'food' ? '🍽️' : act.category === 'adventure' ? '🧗' : act.category === 'culture' ? '🎭' : '🏛️'}</span>
                      <div>
                        <div className="font-medium">{act.name}</div>
                        <div className="text-white/50 text-xs capitalize">{act.time_of_day} • {act.duration_hours}h • {act.category}</div>
                      </div>
                    </div>
                    <span className="text-purple-300 font-semibold">₹{Number(act.cost).toLocaleString()}</span>
                  </div>
                )) : <p className="text-white/40 text-center py-4">No activities added</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
