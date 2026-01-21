import { useState, useEffect } from 'react';
import CitizenApp from './CitizenApp';
import AdminApp from './AdminApp';
import SuperAdminApp from './SuperAdminApp';
import { Shield, User, ArrowRight, Crown } from 'lucide-react';

export default function PortalSelector() {
  const [selectedPortal, setSelectedPortal] = useState<'citizen' | 'admin' | 'superadmin' | null>(null);
  const [adminRefreshTrigger, setAdminRefreshTrigger] = useState(0);

  // Check if user is already logged into a portal
  const isCitizenLoggedIn = localStorage.getItem('isAuthenticated') === 'true';
  const isAdminLoggedIn = localStorage.getItem('isAdminAuthenticated') === 'true';
  const isSuperAdminLoggedIn = localStorage.getItem('isSuperAdminAuthenticated') === 'true';

  // Listen for complaint updates at the top level
  useEffect(() => {
    const handleComplaintUpdate = () => {
      console.log('PortalSelector - complaintUpdate received, incrementing admin refresh trigger');
      setAdminRefreshTrigger(prev => prev + 1);
    };

    window.addEventListener('complaintUpdate', handleComplaintUpdate);
    document.addEventListener('complaintUpdate', handleComplaintUpdate);

    return () => {
      window.removeEventListener('complaintUpdate', handleComplaintUpdate);
      document.removeEventListener('complaintUpdate', handleComplaintUpdate);
    };
  }, []);

  // Auto-select portal if already logged in
  if (!selectedPortal) {
    if (isCitizenLoggedIn && !isAdminLoggedIn && !isSuperAdminLoggedIn) {
      return <CitizenApp />;
    }
    if (isAdminLoggedIn && !isCitizenLoggedIn && !isSuperAdminLoggedIn) {
      return <AdminApp refreshTrigger={adminRefreshTrigger} />;
    }
    if (isSuperAdminLoggedIn && !isCitizenLoggedIn && !isAdminLoggedIn) {
      return <SuperAdminApp />;
    }
  }

  if (selectedPortal === 'citizen') {
    return <CitizenApp />;
  }

  if (selectedPortal === 'admin') {
    return <AdminApp refreshTrigger={adminRefreshTrigger} />;
  }

  if (selectedPortal === 'superadmin') {
    return <SuperAdminApp />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield size={40} className="text-white" />
          </div>
          <h1 className="text-4xl text-white mb-3">Grievance Redressal System</h1>
          <p className="text-blue-100 text-lg">Government of Goa</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Citizen Portal */}
          <button
            onClick={() => setSelectedPortal('citizen')}
            className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all hover:scale-105 active:scale-100 text-left group"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
              <User size={32} className="text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl mb-3 text-gray-900">Citizen Portal</h2>
            <p className="text-gray-600 mb-6">
              Submit complaints, track grievances, and provide feedback on resolutions.
            </p>
            <div className="flex items-center text-blue-600 group-hover:text-blue-700">
              <span className="mr-2">Access Portal</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Admin Portal */}
          <button
            onClick={() => setSelectedPortal('admin')}
            className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all hover:scale-105 active:scale-100 text-left group"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
              <Shield size={32} className="text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl mb-3 text-gray-900">Admin Portal</h2>
            <p className="text-gray-600 mb-6">
              Review complaints, verify locations, validate submissions, and manage grievances.
            </p>
            <div className="flex items-center text-purple-600 group-hover:text-purple-700">
              <span className="mr-2">Access Portal</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Super Admin Portal */}
          <button
            onClick={() => setSelectedPortal('superadmin')}
            className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all hover:scale-105 active:scale-100 text-left group"
          >
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
              <Crown size={32} className="text-red-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl mb-3 text-gray-900">Super Admin Portal</h2>
            <p className="text-gray-600 mb-6">
              Manage users, configure settings, and oversee the entire system.
            </p>
            <div className="flex items-center text-red-600 group-hover:text-red-700">
              <span className="mr-2">Access Portal</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-blue-100 text-sm">
            Select your portal to continue
          </p>
        </div>
      </div>
    </div>
  );
}