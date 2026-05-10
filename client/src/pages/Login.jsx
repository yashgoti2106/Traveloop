import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true); setError('');
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md border border-white/20">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">✈️ Traveloop</h1>
          <p className="text-purple-200">Plan Smart. Travel Easy.</p>
        </div>
        {error && <div className="bg-red-500/20 border border-red-400 text-red-200 rounded-lg p-3 mb-4">{error}</div>}
        <div className="space-y-4">
          <input type="email" placeholder="Email"
            className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white placeholder-white/50 outline-none focus:border-purple-400"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input type="password" placeholder="Password"
            className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white placeholder-white/50 outline-none focus:border-purple-400"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          <button onClick={handleSubmit} disabled={loading}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-xl transition-all">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
        <p className="text-center text-white/60 mt-6">
          Don't have an account? <Link to="/signup" className="text-purple-300 hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
