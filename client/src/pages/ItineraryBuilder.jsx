import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function ItineraryBuilder() {
  const [step, setStep] = useState(1);
  const [tripInfo, setTripInfo] = useState({ budget: '', travelers: 1, days: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [activeScenario, setActiveScenario] = useState('balanced');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const suggestions = [
    '7 days in Rajasthan for 2 people, love heritage and food',
    '5 days Goa trip with friends, beach and nightlife vibes',
    '10 days Kerala backwaters and hill stations, relaxed pace',
    '4 days Manali trip for 4 people, adventure and mountains',
  ];

  const handleGenerate = async () => {
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await api.post('/itinerary/generate', {
        userMessage: message, budget: tripInfo.budget,
        travelers: tripInfo.travelers, days: tripInfo.days
      });
      setItinerary(res.data);
      setStep(3);
    } catch (err) {
      alert('AI generation failed. Please try again.');
    } finally { setLoading(false); }
  };

  const getScenarioTotal = () => {
    if (!itinerary) return 0;
    if (activeScenario === 'backpacker') return itinerary.backpacker_total;
    if (activeScenario === 'splurge') return itinerary.splurge_total;
    return itinerary.balanced_total || itinerary.total_estimated_cost;
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const tripData = {
        name: itinerary.trip_name, description: message,
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + itinerary.total_days * 86400000).toISOString().split('T')[0],
        total_budget: getScenarioTotal(), traveler_count: tripInfo.travelers,
        travel_style: activeScenario, raw_itinerary: itinerary,
        stops: itinerary.stops,
        budget_breakdown: { ...itinerary.budget_breakdown, total: getScenarioTotal() }
      };
      const res = await api.post('/trips', tripData);
      navigate(`/trip/${res.data.id}`);
    } catch (err) { alert('Failed to save trip'); }
    finally { setSaving(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="flex items-center px-6 py-4 border-b border-white/10">
        <button onClick={() => navigate('/')} className="text-white/60 hover:text-white mr-4">← Back</button>
        <h1 className="text-xl font-bold">✈️ AI Trip Planner</h1>
      </nav>
      <div className="max-w-3xl mx-auto px-6 py-10">
        {step === 1 && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Tell us about your trip</h2>
            <p className="text-white/60 mb-8">Quick details to help AI plan better</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div>
                <label className="block text-white/70 mb-2 text-sm">Total Budget (₹)</label>
                <input type="number" placeholder="e.g. 50000" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white outline-none focus:border-purple-400" value={tripInfo.budget} onChange={e => setTripInfo({...tripInfo, budget: e.target.value})} />
              </div>
              <div>
                <label className="block text-white/70 mb-2 text-sm">Number of Travelers</label>
                <input type="number" min="1" max="20" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white outline-none focus:border-purple-400" value={tripInfo.travelers} onChange={e => setTripInfo({...tripInfo, travelers: e.target.value})} />
              </div>
              <div>
                <label className="block text-white/70 mb-2 text-sm">Number of Days</label>
                <input type="number" min="1" placeholder="e.g. 7" className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white outline-none focus:border-purple-400" value={tripInfo.days} onChange={e => setTripInfo({...tripInfo, days: e.target.value})} />
              </div>
            </div>
            <button onClick={() => setStep(2)} className="w-full bg-purple-500 hover:bg-purple-600 py-3 rounded-xl font-semibold">Continue →</button>
          </div>
        )}
        {step === 2 && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Describe your dream trip</h2>
            <p className="text-white/60 mb-6">Be as specific or vague as you like — our AI handles the rest</p>
            <div className="mb-4">
              <p className="text-white/50 text-sm mb-3">Quick suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map(s => (
                  <button key={s} onClick={() => setMessage(s)} className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-4 py-2 text-sm transition-all">{s}</button>
                ))}
              </div>
            </div>
            <textarea rows={5} placeholder="e.g. I want to spend 7 days in Rajasthan with my partner..." className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-white/40 outline-none focus:border-purple-400 resize-none mb-4" value={message} onChange={e => setMessage(e.target.value)} />
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-xl font-semibold">← Back</button>
              <button onClick={handleGenerate} disabled={loading || !message.trim()} className="flex-1 bg-purple-500 hover:bg-purple-600 disabled:opacity-50 py-3 rounded-xl font-semibold">{loading ? '🤖 AI is planning...' : '✨ Generate Itinerary'}</button>
            </div>
            {loading && (<div className="mt-6 text-center"><div className="text-4xl mb-3 animate-bounce">🗺️</div><p className="text-white/60">Our AI is crafting your perfect itinerary...</p></div>)}
          </div>
        )}
        {step === 3 && itinerary && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">{itinerary.trip_name}</h2>
              <span className="text-white/60">{itinerary.total_days} days • {itinerary.traveler_count} travelers</span>
            </div>
            <div className="bg-white/10 rounded-2xl p-1 flex mb-8 border border-white/10">
              {['backpacker', 'balanced', 'splurge'].map(s => (
                <button key={s} onClick={() => setActiveScenario(s)} className={`flex-1 py-2 rounded-xl font-semibold capitalize transition-all ${activeScenario === s ? 'bg-purple-500 text-white' : 'text-white/60 hover:text-white'}`}>{s === 'backpacker' ? '🎒 Budget' : s === 'balanced' ? '⚖️ Balanced' : '💎 Splurge'}</button>
              ))}
            </div>
            <div className="bg-gradient-to-r from-purple-600/40 to-pink-600/40 border border-purple-500/40 rounded-2xl p-6 mb-8 text-center">
              <div className="text-white/70 text-sm mb-1">Estimated Total Cost</div>
              <div className="text-4xl font-bold">₹{getScenarioTotal()?.toLocaleString()}</div>
              <div className="text-white/60 text-sm mt-1">for {itinerary.traveler_count} traveler(s)</div>
            </div>
            <div className="space-y-4 mb-8">
              {itinerary.stops?.map((stop, i) => (
                <div key={i} className="bg-white/10 border border-white/10 rounded-2xl p-5">
                  <div className="mb-3">
                    <h3 className="text-lg font-bold">📍 {stop.city}, {stop.country}</h3>
                    <p className="text-white/60 text-sm">{stop.days} day(s) • Stay: ₹{stop.estimated_stay_cost?.toLocaleString()} • Food: ₹{stop.estimated_food_cost?.toLocaleString()}</p>
                  </div>
                  <div className="space-y-2">
                    {stop.activities?.map((act, j) => (
                      <div key={j} className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-2">
                        <div><span className="font-medium">{act.name}</span><span className="text-white/50 text-xs ml-2">{act.time_of_day} • {act.duration_hours}h</span></div>
                        <span className="text-purple-300">₹{act.cost?.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-xl">← Regenerate</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 bg-purple-500 hover:bg-purple-600 py-3 rounded-xl font-semibold">{saving ? 'Saving...' : '💾 Save Trip'}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
