import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import api from '../api/axios';

const COLORS = ['#a855f7', '#ec4899', '#06b6d4', '#10b981', '#f59e0b'];

export default function BudgetView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);

  useEffect(() => { api.get(`/trips/${id}`).then(r => setTrip(r.data)); }, [id]);

  if (!trip) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>;

  const budget = trip.budget;
  const chartData = budget ? [
    { name: 'Transport', value: Number(budget.transport) },
    { name: 'Accommodation', value: Number(budget.accommodation) },
    { name: 'Activities', value: Number(budget.activities) },
    { name: 'Food', value: Number(budget.food) },
    { name: 'Misc', value: Number(budget.miscellaneous) },
  ].filter(d => d.value > 0) : [];

  const totalDays = trip.stops?.reduce((sum, s) => sum + (s.days || 1), 0) || 1;
  const avgPerDay = budget ? Math.round(Number(budget.total) / totalDays) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button onClick={() => navigate(`/trip/${id}`)} className="text-white/60 hover:text-white">← Back to Itinerary</button>
        <button onClick={() => navigate(`/trip/${id}/agencies`)} className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-xl text-sm font-semibold">🏢 Find Agency</button>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-2">Budget Breakdown</h2>
        <p className="text-white/60 mb-8">{trip.name}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Budget', value: `₹${Number(trip.total_budget).toLocaleString()}`, icon: '💰' },
            { label: 'Avg Per Day', value: `₹${avgPerDay.toLocaleString()}`, icon: '📅' },
            { label: 'Total Days', value: `${totalDays} days`, icon: '🗓️' },
            { label: 'Travelers', value: `${trip.traveler_count} people`, icon: '👥' },
          ].map(item => (
            <div key={item.label} className="bg-white/10 border border-white/10 rounded-2xl p-4 text-center">
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="font-bold text-lg">{item.value}</div>
              <div className="text-white/60 text-sm">{item.label}</div>
            </div>
          ))}
        </div>
        {chartData.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/10 border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Cost Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={chartData} dataKey="value" cx="50%" cy="50%" outerRadius={80} label={({name, percent}) => `${name} ${(percent*100).toFixed(0)}%`}>
                    {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={v => `₹${Number(v).toLocaleString()}`} contentStyle={{ background: '#1e1b4b', border: 'none', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Cost by Category</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
                  <Tooltip formatter={v => `₹${Number(v).toLocaleString()}`} contentStyle={{ background: '#1e1b4b', border: 'none', borderRadius: '8px' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {chartData.length > 0 && (
          <div className="bg-white/10 border border-white/10 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Expense Details</h3>
            <div className="space-y-3">
              {chartData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-semibold">₹{item.value.toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-white/20 pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-purple-300">₹{Number(budget.total).toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
