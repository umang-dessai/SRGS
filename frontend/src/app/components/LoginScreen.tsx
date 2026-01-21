import { useState } from 'react';
import { Eye, EyeOff, Mail, Phone, Lock, AlertCircle, ArrowLeft } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onNavigateToRegister: () => void;
  onBack?: () => void;
}

export function LoginScreen({ onLoginSuccess, onNavigateToRegister, onBack }: LoginScreenProps) {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validate inputs
    if (!identifier || !password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Validate format
    if (loginMethod === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(identifier)) {
        setError('Please enter a valid email address');
        setIsLoading(false);
        return;
      }
    } else {
      const phoneRegex = /^\+?1?\s*\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;
      if (!phoneRegex.test(identifier)) {
        setError('Please enter a valid phone number');
        setIsLoading(false);
        return;
      }
    }

    // Simulate API call
    setTimeout(() => {
      // Get citizen profiles from localStorage
      const citizenProfiles = JSON.parse(localStorage.getItem('citizenProfiles') || '[]');
      console.log('Login - citizenProfiles:', citizenProfiles);
      console.log('Login - identifier:', identifier, 'password:', password);
      
      // Find user by email or phone
      let user = null;
      if (loginMethod === 'email') {
        user = citizenProfiles.find((u: any) => u.email === identifier && u.password === password);
      } else {
        // For phone, normalize the input
        const normalizedPhone = identifier.replace(/\D/g, '');
        user = citizenProfiles.find((u: any) => {
          const userPhoneNormalized = u.phone.replace(/\D/g, '');
          return userPhoneNormalized === normalizedPhone && u.password === password;
        });
      }

      console.log('Login - found user:', user);

      // Fallback for demo: if not found and matches John Smith, use default
      if (!user && identifier === 'john.smith@email.com' && password === 'Password123!') {
        user = {
          id: 'CIT005',
          name: 'John Smith',
          email: 'john.smith@email.com',
          phone: '+1 (555) 123-4567',
          password: 'Password123!',
          address: '123 Main Street, Ward 5, District Central',
          ward: 'Ward 5',
          district: 'Central',
          memberSince: '2024-01-01',
          accountStatus: 'active',
          misuseScore: 0
        };
      }

      if (user && user.accountStatus === 'active') {
        // Store auth state
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', user.email);
        localStorage.setItem('userPhone', user.phone);
        localStorage.setItem('userName', user.name);
        localStorage.setItem('userId', user.id);
        onLoginSuccess();
      } else if (user && user.accountStatus !== 'active') {
        setError('Your account has been suspended. Please contact support.');
        setIsLoading(false);
      } else {
        setError('Invalid credentials. Please check your email/phone and password and try again.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center p-4">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute top-6 left-6 p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
          title="Back to portal selection"
        >
          <ArrowLeft size={24} />
        </button>
      )}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock size={40} />
          </div>
          <h1 className="text-2xl mb-2">Welcome Back</h1>
          <p className="text-blue-100 text-sm">Sign in to your account</p>
        </div>

        {/* Form */}
        <div className="p-8">
          {/* Login Method Toggle */}
          <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
            <button
              type="button"
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2 ${
                loginMethod === 'email'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              <Mail size={18} />
              <span className="text-sm">Email</span>
            </button>
            <button
              type="button"
              onClick={() => setLoginMethod('phone')}
              className={`flex-1 py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2 ${
                loginMethod === 'phone'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              <Phone size={18} />
              <span className="text-sm">Phone</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email/Phone Input */}
            <div>
              <label className="block text-sm mb-2">
                {loginMethod === 'email' ? 'Email Address' : 'Phone Number'}
              </label>
              <input
                type={loginMethod === 'email' ? 'email' : 'tel'}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={loginMethod === 'email' ? 'your.email@example.com' : '+1 (555) 123-4567'}
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>

            {/* Demo Credentials */}
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-600 mb-1">Demo Credentials:</p>
              <p className="text-xs text-blue-800">Email: john.smith@email.com</p>
              <p className="text-xs text-blue-800">Phone: +1 (555) 123-4567</p>
              <p className="text-xs text-blue-800">Password: Password123!</p>
            </div>

            {/* Forgot Password */}
            <div className="text-center">
              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Don't have an account?</span>
              </div>
            </div>

            {/* Register Button */}
            <button
              type="button"
              onClick={onNavigateToRegister}
              className="w-full py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Create New Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}