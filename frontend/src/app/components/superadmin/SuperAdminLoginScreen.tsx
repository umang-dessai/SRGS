import { useState } from 'react';
import { Lock, User, Crown, ArrowLeft } from 'lucide-react';

interface SuperAdminLoginScreenProps {
  onLoginSuccess: () => void;
  onBack?: () => void;
}

export function SuperAdminLoginScreen({ onLoginSuccess, onBack }: SuperAdminLoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Mock super admin credentials
    setTimeout(() => {
      if (email === 'superadmin@goa.gov.in' && password === 'super123') {
        localStorage.setItem('isSuperAdminAuthenticated', 'true');
        localStorage.setItem('superAdminEmail', email);
        localStorage.setItem('superAdminName', 'Super Administrator');
        onLoginSuccess();
      } else {
        setError('Invalid credentials. Use superadmin@goa.gov.in / super123');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          {onBack && (
            <button
              onClick={onBack}
              className="absolute top-6 left-6 p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              title="Back to portal selection"
            >
              <ArrowLeft size={24} />
            </button>
          )}
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown size={32} className="text-white" />
          </div>
          <h1 className="text-2xl mb-2">Super Admin Portal</h1>
          <p className="text-gray-600 text-sm">System Administration</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <User size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="superadmin@goa.gov.in"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Logging in...</span>
              </>
            ) : (
              <span>Login to Super Admin Portal</span>
            )}
          </button>
        </form>

        <div className="mt-6 p-4 bg-purple-50 border border-purple-100 rounded-lg">
          <p className="text-xs text-purple-800 mb-2">Demo Credentials:</p>
          <p className="text-xs text-purple-600 font-mono">superadmin@goa.gov.in / super123</p>
        </div>
      </div>
    </div>
  );
}