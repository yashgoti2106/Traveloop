import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import MyTrips from './pages/MyTrips';
import ItineraryBuilder from './pages/ItineraryBuilder';
import ItineraryView from './pages/ItineraryView';
import BudgetView from './pages/BudgetView';
import AgencySuggestions from './pages/AgencySuggestions';
import PublicShare from './pages/PublicShare';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen text-white text-xl">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/share/:token" element={<PublicShare />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/my-trips" element={<ProtectedRoute><MyTrips /></ProtectedRoute>} />
          <Route path="/plan" element={<ProtectedRoute><ItineraryBuilder /></ProtectedRoute>} />
          <Route path="/trip/:id" element={<ProtectedRoute><ItineraryView /></ProtectedRoute>} />
          <Route path="/trip/:id/budget" element={<ProtectedRoute><BudgetView /></ProtectedRoute>} />
          <Route path="/trip/:id/agencies" element={<ProtectedRoute><AgencySuggestions /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
