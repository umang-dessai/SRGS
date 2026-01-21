import { useState } from 'react';
import { Lock, User, Shield, ArrowLeft } from 'lucide-react';

interface AdminLoginScreenProps {
  onLoginSuccess: (role: 'super_admin' | 'department_admin', userData: any) => void;
  onBack?: () => void;
}

export function AdminLoginScreen({ onLoginSuccess, onBack }: AdminLoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      // Get all admin users from localStorage
      let adminUsers = JSON.parse(localStorage.getItem('adminUsers') || '[]');
      
      // Initialize with demo admin if empty
      if (adminUsers.length === 0) {
        const demoAdmins = [
          {
            id: 'ADMIN001',
            name: 'Super Administrator',
            email: 'superadmin@goa.gov.in',
            password: 'super123',
            role: 'super_admin',
            status: 'active',
            createdAt: new Date().toISOString(),
            createdBy: 'System'
          },
          {
            id: 'ADMIN002',
            name: 'Demo Admin',
            email: 'admin@goa.gov.in',
            password: 'admin123',
            role: 'department_admin',
            departmentId: 'DEPT001',
            departmentName: 'Public Works',
            status: 'active',
            createdAt: new Date().toISOString(),
            createdBy: 'System'
          }
        ];
        localStorage.setItem('adminUsers', JSON.stringify(demoAdmins));
        adminUsers = demoAdmins;
      }
      
      // Find matching user
      const user = adminUsers.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (user) {
        // Check if account is active
        if (user.status !== 'active') {
          setError('Your account has been deactivated. Please contact the administrator.');
          setIsLoading(false);
          return;
        }

        // For department admin, verify department assignment
        if (user.role === 'department_admin' && !user.departmentId) {
          setError('No department assigned to your account. Please contact the administrator.');
          setIsLoading(false);
          return;
        }

        // Store authentication data based on role
        if (user.role === 'super_admin') {
          localStorage.setItem('isSuperAdminAuthenticated', 'true');
          localStorage.setItem('superAdminEmail', user.email);
          localStorage.setItem('superAdminName', user.name);
        } else if (user.role === 'department_admin') {
          localStorage.setItem('isAdminAuthenticated', 'true');
          localStorage.setItem('adminEmail', user.email);
          localStorage.setItem('adminName', user.name);
          localStorage.setItem('adminDepartment', user.departmentName || '');
          localStorage.setItem('adminDepartmentId', user.departmentId || '');
        }

        // Call success callback with role and user data
        onLoginSuccess(user.role, user);
      } else {
        setError('Invalid email or password. Please try again.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-6">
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
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield size={32} className="text-blue-600" />
          </div>
          <h1 className="text-2xl mb-2">Admin Portal</h1>
          <p className="text-gray-600 text-sm">Grievance Redressal System</p>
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
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="admin@goa.gov.in"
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
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Logging in...</span>
              </>
            ) : (
              <span>Login to Admin Portal</span>
            )}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <p className="text-xs text-blue-800 mb-2">Demo Credentials:</p>
          <p className="text-xs text-blue-600 font-mono">admin@goa.gov.in / admin123</p>
        </div>
      </div>
    </div>
  );
}