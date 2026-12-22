import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLoginPage: React.FC = () => {
  const [passcode, setPasscode] = useState('admin123');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const ok = await loginAsAdmin(passcode);
      if (ok) {
        navigate('/admin/dashboard');
      } else {
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-sm w-full bg-white p-8 rounded-3xl border border-charcoal/20 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-charcoal text-parchment-100 flex items-center justify-center mx-auto mb-2">
            <Shield className="w-6 h-6 text-terracotta-400" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
            Curatorial Authority
          </span>
          <h1 className="font-serif text-2xl font-bold text-charcoal">
            Admin & Curator Portal
          </h1>
          <p className="text-xs text-charcoal-muted">
            Protected management of artisan verifications, listing reviews, and assisted onboarding.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
            Invalid curatorial passcode. Please use <code className="font-bold">admin123</code>.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">Curator Passcode</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-muted" />
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode..."
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl font-mono"
              />
            </div>
            <p className="text-[11px] text-charcoal-muted mt-1">
              Demo passcode: <code className="bg-sand-100 px-1 py-0.5 rounded font-mono">admin123</code>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-xs font-semibold bg-charcoal hover:bg-black text-white transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Authenticating...' : 'Enter Curator Portal'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};