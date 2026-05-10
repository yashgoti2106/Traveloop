import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const destinations = [
  { name: 'Rajasthan', emoji: '🏰', desc: 'Forts & Deserts' },
  { name: 'Kerala', emoji: '🌴', desc: 'Backwaters & Beaches' },
  { name: 'Himachal', emoji: '⛰️', desc: 'Mountains & Valleys' },
  { name: 'Goa', emoji: '🏖️', desc: 'Sun, Sea & Vibes' },
  { name: 'Ladakh', emoji: '🗻', desc: 'High Altitude Wonder' },
  { name: 'Meghalaya', emoji: '🌧️', desc: 'Living Root Bridges' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [recentTrips, setRecentTrips] = useState([]);

  useEffect(() => {
    api.get('/trips').then(r => setRecentTrips(r.data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <h1 className="text-2xl font-bold">✈️ Traveloop</h1>
        <div className="flex gap-4 items-center">
          <button onClick={() => navigate('/my-trips')} className="text-white/70 hover:text-white">My Trips</button>
          <button onClick={logout} className="text-white/70 hover:text-white">Logout</button>
        </div>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h2 className="text-4xl font-bold mb-2">Hey {user?.name?.split(' ')[0]} 👋</h2>
          <p className="text-purple-200 text-lg">Where do you want to go next?</p>
        </div>
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 mb-10 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Plan a New Trip with AI</h3>
            <p className="text-white/80">Just describe your dream trip — our AI builds the itinerary in seconds</p>
          </div>
          <button onClick={() => navigate('/plan')}
            className="bg-white text-purple-700 font-bold px-6 py-3 rounded-xl hover:scale-105 transition-all whitespace-nowrap ml-6">
            🚀 Start Planning
          </button>
        </div>
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">Popular Destinations</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {destinations.map(d => (
              <div key={d.name} onClick={() => navigate('/plan')}
                className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-4 cursor-pointer transition-all">
                <div className="text-3xl mb-2">{d.emoji}</div>
                <div className="font-semibold">{d.name}</div>
                <div className="text-white/60 text-sm">{d.desc}</div>
              </div>
            ))}
          </div>
        </div>
        {recentTrips.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Recent Trips</h3>
            <div className="space-y-3">
              {recentTrips.map(trip => (
                <div key={trip.id} onClick={() => navigate(`/trip/${trip.id}`)}
                  className="bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl p-4 cursor-pointer flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{trip.name}</div>
                    <div className="text-white/60 text-sm">{trip.start_date} → {trip.end_date} • {trip.stop_count} cities</div>
                  </div>
                  <div className="text-purple-300 font-semibold">₹{Number(trip.total_budget).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
