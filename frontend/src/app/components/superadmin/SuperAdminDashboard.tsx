import { useState, useEffect } from 'react';
import { LogOut, Building2, Users, FileText, Settings, BarChart3, Crown, Shield } from 'lucide-react';
import { getAllComplaints } from '@/utils/mockDataManager';

interface SuperAdminDashboardProps {
  onNavigateToDepartments: () => void;
  onNavigateToAdmins: () => void;
  onNavigateToAppeals?: () => void;
  onNavigateToAnalytics?: () => void;
  onLogout: () => void;
}

export function SuperAdminDashboard({ onNavigateToDepartments, onNavigateToAdmins, onNavigateToAppeals, onNavigateToAnalytics, onLogout }: SuperAdminDashboardProps) {
  const [stats, setStats] = useState({
    departments: 0,
    categories: 0,
    complaints: 0,
    admins: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const departments = JSON.parse(localStorage.getItem('departments') || '[]');
    const complaints = getAllComplaints();
    const adminUsers = JSON.parse(localStorage.getItem('adminUsers') || '[]');
    
    let totalCategories = 0;
    departments.forEach((dept: any) => {
      if (dept.categories) {
        totalCategories += dept.categories.length;
      }
    });

    setStats({
      departments: departments.length,
      categories: totalCategories,
      complaints: complaints.length,
      admins: adminUsers.filter((u: any) => u.role === 'department_admin' && u.status === 'active').length
    });
  };

  const superAdminName = localStorage.getItem('superAdminName') || 'Super Admin';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Crown size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl mb-1">Super Admin Dashboard</h1>
                <p className="text-purple-100 text-sm">{superAdminName}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm">Logout</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Building2 size={24} className="text-purple-200" />
                <span className="text-sm text-purple-100">Departments</span>
              </div>
              <p className="text-3xl">{stats.departments}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 size={24} className="text-purple-200" />
                <span className="text-sm text-purple-100">Categories</span>
              </div>
              <p className="text-3xl">{stats.categories}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <FileText size={24} className="text-purple-200" />
                <span className="text-sm text-purple-100">Total Complaints</span>
              </div>
              <p className="text-3xl">{stats.complaints}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Users size={24} className="text-purple-200" />
                <span className="text-sm text-purple-100">Active Admins</span>
              </div>
              <p className="text-3xl">{stats.admins}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <h2 className="text-2xl mb-2">System Management</h2>
          <p className="text-gray-600">Manage departments, categories, and system settings</p>
        </div>

        {/* Management Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Department Management */}
          <button
            onClick={onNavigateToDepartments}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border-2 border-transparent hover:border-purple-200"
          >
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
              <Building2 size={28} className="text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl mb-2 text-gray-900">Department Management</h3>
            <p className="text-gray-600 text-sm mb-4">
              Create, update, and manage departments and their categories
            </p>
            <div className="text-purple-600 text-sm font-medium group-hover:text-purple-700">
              Manage Departments →
            </div>
          </button>

          {/* User Management */}
          <button
            onClick={onNavigateToAdmins}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border-2 border-transparent hover:border-purple-200"
          >
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
              <Users size={28} className="text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl mb-2 text-gray-900">User Management</h3>
            <p className="text-gray-600 text-sm mb-4">
              Manage admin users and their permissions
            </p>
            <div className="text-purple-600 text-sm font-medium group-hover:text-purple-700">
              Manage Admins →
            </div>
          </button>

          {/* Appeals Management */}
          {onNavigateToAppeals && (
            <button
              onClick={onNavigateToAppeals}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
                <Shield size={28} className="text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Appeals Management</h3>
              <p className="text-gray-600 text-sm mb-4">
                Manage user appeals and resolutions
              </p>
              <div className="text-purple-600 text-sm font-medium group-hover:text-purple-700">
                Manage Appeals →
              </div>
            </button>
          )}

          {/* System Settings */}
          <div className="bg-white rounded-xl shadow-sm p-6 opacity-50 cursor-not-allowed border-2 border-gray-100">
            <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
              <Settings size={28} className="text-gray-400" />
            </div>
            <h3 className="text-xl mb-2 text-gray-500">System Settings</h3>
            <p className="text-gray-400 text-sm mb-4">
              Configure system-wide settings and preferences
            </p>
            <div className="text-gray-400 text-sm">
              Coming Soon
            </div>
          </div>

          {/* Analytics */}
          {onNavigateToAnalytics && (
            <button
              onClick={onNavigateToAnalytics}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border-2 border-transparent hover:border-purple-200"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
                <BarChart3 size={28} className="text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">Analytics & Reports</h3>
              <p className="text-gray-600 text-sm mb-4">
                View system analytics and generate reports
              </p>
              <div className="text-purple-600 text-sm font-medium group-hover:text-purple-700">
                Manage Analytics →
              </div>
            </button>
          )}
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg mb-4">Recent System Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">System initialized successfully</p>
                <p className="text-xs text-gray-500">All departments loaded</p>
              </div>
              <span className="text-xs text-gray-400">Just now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}