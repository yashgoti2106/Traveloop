import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function AgencySuggestions() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agencies, setAgencies] = useState([]);
  const [trip, setTrip] = useState(null);
  const [requesting, setRequesting] = useState(null);
  const [quotes, setQuotes] = useState({});

  useEffect(() => {
    api.get(`/trips/${id}`).then(r => setTrip(r.data));
    api.get(`/agencies/suggest/${id}`).then(r => setAgencies(r.data));
  }, [id]);

  const requestQuote = async (agencyId) => {
    setRequesting(agencyId);
    try {
      const res = await api.post('/agencies/quote', { trip_id: id, agency_id: agencyId });
      setQuotes(prev => ({ ...prev, [agencyId]: res.data }));
    } catch { alert('Failed to request quote'); }
    finally { setRequesting(null); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="flex items-center px-6 py-4 border-b border-white/10">
        <button onClick={() => navigate(`/trip/${id}`)} className="text-white/60 hover:text-white mr-4">← Back</button>
        <h1 className="text-xl font-bold">🏢 Find a Travel Agency</h1>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Let Experts Handle It</h2>
          <p className="text-white/60">Your itinerary is ready. Share it with a verified agency — they'll arrange everything.</p>
        </div>
        {trip && (
          <div className="bg-purple-600/30 border border-purple-500/40 rounded-2xl p-4 mb-8 flex items-center justify-between">
            <div>
              <div className="font-semibold">{trip.name}</div>
              <div className="text-white/60 text-sm">{trip.traveler_count} travelers • Budget: ₹{Number(trip.total_budget).toLocaleString()}</div>
            </div>
            <span className="bg-green-500/30 text-green-300 px-3 py-1 rounded-full text-sm">✅ Itinerary Ready</span>
          </div>
        )}
        <div className="space-y-4">
          {agencies.map(agency => {
            const quote = quotes[agency.id];
            return (
              <div key={agency.id} className="bg-white/10 border border-white/10 rounded-2xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{agency.name}</h3>
                    <p className="text-white/60 text-sm mb-2">📍 {agency.region} • 🎯 {agency.specialization}</p>
                    <div className="flex gap-2 flex-wrap">
                      <span className="bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-full text-xs">⭐ {agency.rating} ({agency.review_count} reviews)</span>
                      <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full text-xs">💼 Markup: ~{agency.markup_percent}%</span>
                      {agency.verified && <span className="bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full text-xs">✅ Verified</span>}
                    </div>
                  </div>
                  {!quote && (
                    <button onClick={() => requestQuote(agency.id)} disabled={requesting === agency.id}
                      className="bg-purple-500 hover:bg-purple-600 disabled:opacity-50 px-5 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap ml-4">
                      {requesting === agency.id ? 'Sending...' : '📩 Send Itinerary'}
                    </button>
                  )}
                </div>
                <p className="text-white/50 text-sm mb-4">✅ Handles: {agency.handles}</p>
                <div className="text-xs text-white/40">📧 {agency.contact_email} • 📞 {agency.contact_phone}</div>
                {quote && (
                  <div className="mt-4 bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                    <h4 className="text-green-300 font-semibold mb-3">📋 Quote Received!</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                      <div className="flex justify-between"><span className="text-white/60">Flights</span><span>₹{Number(quote.transport_cost).toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-white/60">Hotels</span><span>₹{Number(quote.hotel_cost).toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-white/60">Local Transport</span><span>₹{Number(quote.transport_local_cost).toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-white/60">Activities</span><span>₹{Number(quote.activity_cost).toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-white/60">Agency Fee</span><span>₹{Number(quote.agency_fee).toLocaleString()}</span></div>
                    </div>
                    <div className="border-t border-green-500/30 pt-3 flex items-center justify-between">
                      <div>
                        <span className="text-white/60 text-sm">Total Quote: </span>
                        <span className="text-2xl font-bold text-green-300">₹{Number(quote.total_quote).toLocaleString()}</span>
                      </div>
                      <button className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-xl font-semibold text-sm">✅ Accept Quote</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
