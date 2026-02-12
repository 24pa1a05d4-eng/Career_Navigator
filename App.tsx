
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CareerForm from './pages/CareerForm';
import Results from './pages/Results';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Basic local session check
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link to="/" className="text-xl font-bold flex items-center gap-2">
                <span className="bg-white text-indigo-600 p-1 rounded">🚀</span>
                Smart Career Navigator
              </Link>
              <div className="flex gap-4">
                {user ? (
                  <>
                    <Link to="/dashboard" className="hover:text-indigo-200">Dashboard</Link>
                    <Link to="/generate" className="hover:text-indigo-200">New Plan</Link>
                    <button onClick={logout} className="bg-indigo-700 px-3 py-1 rounded hover:bg-indigo-800">Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="hover:text-indigo-200">Login</Link>
                    <Link to="/register" className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100">Register</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} />
            <Route path="/register" element={!user ? <Register setUser={setUser} /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/generate" element={user ? <CareerForm /> : <Navigate to="/login" />} />
            <Route path="/results" element={user ? <Results /> : <Navigate to="/login" />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-400 py-6 text-center">
          <p>© 2024 Smart Career Navigator. Empowering students for a better future.</p>
        </footer>
      </div>
    </Router>
  );
};

const Home: React.FC<{ user: UserProfile | null }> = ({ user }) => (
  <div className="max-w-4xl mx-auto py-20 px-4 text-center">
    <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Find Your Perfect Career Path</h1>
    <p className="text-xl text-gray-600 mb-10">AI-powered, structured career roadmaps designed for Indian students. From 10th class to professional life.</p>
    <div className="flex justify-center gap-4">
      {user ? (
        <Link to="/generate" className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition">Get Started Now</Link>
      ) : (
        <Link to="/register" className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition">Create Free Account</Link>
      )}
    </div>
    
    <div className="mt-20 grid md:grid-cols-3 gap-8">
      <div className="p-6 bg-white rounded-xl shadow-sm border">
        <div className="text-3xl mb-4">🗺️</div>
        <h3 className="text-xl font-bold mb-2">Detailed Roadmaps</h3>
        <p className="text-gray-500">Step-by-step guidance from education to your first salary.</p>
      </div>
      <div className="p-6 bg-white rounded-xl shadow-sm border">
        <div className="text-3xl mb-4">💰</div>
        <h3 className="text-xl font-bold mb-2">Budget Friendly</h3>
        <p className="text-gray-500">Specific recommendations for low, medium, and high budgets.</p>
      </div>
      <div className="p-6 bg-white rounded-xl shadow-sm border">
        <div className="text-3xl mb-4">🌐</div>
        <h3 className="text-xl font-bold mb-2">Multilingual</h3>
        <p className="text-gray-500">Available in English, Hindi, and Telugu for better accessibility.</p>
      </div>
    </div>
  </div>
);

export default App;
