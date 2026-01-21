import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, User, Mail, Shield, Building2, Key, AlertCircle, CheckCircle, Search, Power, PowerOff, Edit2, X } from 'lucide-react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'super_admin' | 'department_admin';
  departmentId?: string;
  departmentName?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  createdBy: string;
}

interface AdminManagementScreenProps {
  onBack: () => void;
}

export function AdminManagementScreen({ onBack }: AdminManagementScreenProps) {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'super_admin' | 'department_admin'>('all');

  useEffect(() => {
    loadAdmins();
    loadDepartments();
  }, []);

  const loadAdmins = () => {
    const stored = localStorage.getItem('adminUsers');
    if (stored) {
      setAdmins(JSON.parse(stored));
    } else {
      // Initialize with default super admin
      const defaultAdmins: AdminUser[] = [
        {
          id: 'ADMIN001',
          name: 'Super Administrator',
          email: 'superadmin@goa.gov.in',
          password: 'super123',
          role: 'super_admin',
          status: 'active',
          createdAt: new Date().toISOString(),
          createdBy: 'System'
        }
      ];
      localStorage.setItem('adminUsers', JSON.stringify(defaultAdmins));
      setAdmins(defaultAdmins);
    }
  };

  const loadDepartments = () => {
    const stored = localStorage.getItem('departments');
    if (stored) {
      const depts = JSON.parse(stored);
      setDepartments(depts.filter((d: any) => d.status === 'active'));
    }
  };

  const handleToggleStatus = (adminId: string) => {
    const updated: AdminUser[] = admins.map(admin => {
      if (admin.id === adminId) {
        return { ...admin, status: admin.status === 'active' ? 'inactive' : 'active' };
      }
      return admin;
    });
    setAdmins(updated);
    localStorage.setItem('adminUsers', JSON.stringify(updated));
  };

  const getFilteredAdmins = () => {
    let filtered = admins;

    if (filterRole !== 'all') {
      filtered = filtered.filter(a => a.role === filterRole);
    }

    if (searchQuery) {
      filtered = filtered.filter(a =>
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.departmentName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const handleCreateSuccess = () => {
    loadAdmins();
    setShowCreateModal(false);
  };

  const filteredAdmins = getFilteredAdmins();
  const stats = {
    total: admins.length,
    superAdmins: admins.filter(a => a.role === 'super_admin').length,
    departmentAdmins: admins.filter(a => a.role === 'department_admin').length,
    active: admins.filter(a => a.status === 'active').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl mb-1">Admin Management</h1>
              <p className="text-purple-100 text-sm">Manage system administrators</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
            >
              <Plus size={20} />
              <span>Create Admin</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Total Admins</p>
              <p className="text-2xl">{stats.total}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Super Admins</p>
              <p className="text-2xl">{stats.superAdmins}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Department Admins</p>
              <p className="text-2xl">{stats.departmentAdmins}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Active</p>
              <p className="text-2xl">{stats.active}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search admins..."
                className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterRole('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterRole === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                All ({stats.total})
              </button>
              <button
                onClick={() => setFilterRole('super_admin')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterRole === 'super_admin' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Super Admin ({stats.superAdmins})
              </button>
              <button
                onClick={() => setFilterRole('department_admin')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterRole === 'department_admin' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Dept Admin ({stats.departmentAdmins})
              </button>
            </div>
          </div>
        </div>

        {/* Admin List */}
        <div className="space-y-4">
          {filteredAdmins.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <User size={48} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No admins found</p>
            </div>
          ) : (
            filteredAdmins.map(admin => (
              <div
                key={admin.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        admin.role === 'super_admin' 
                          ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
                          : 'bg-blue-100'
                      }`}>
                        {admin.role === 'super_admin' ? (
                          <Shield size={24} className="text-white" />
                        ) : (
                          <User size={24} className="text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg text-gray-900">{admin.name}</h3>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            admin.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {admin.status === 'active' ? (
                              <span className="flex items-center gap-1">
                                <CheckCircle size={10} />
                                Active
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <AlertCircle size={10} />
                                Inactive
                              </span>
                            )}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            admin.role === 'super_admin'
                              ? 'bg-purple-100 text-purple-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {admin.role === 'super_admin' ? 'Super Admin' : 'Department Admin'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{admin.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                      <div>
                        <p className="text-xs text-gray-500">Admin ID</p>
                        <p className="text-sm text-gray-900">{admin.id}</p>
                      </div>
                      {admin.departmentName && (
                        <div>
                          <p className="text-xs text-gray-500">Department</p>
                          <p className="text-sm text-gray-900">{admin.departmentName}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-xs text-gray-500">Created By</p>
                        <p className="text-sm text-gray-900">{admin.createdBy}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Created On</p>
                        <p className="text-sm text-gray-900">
                          {new Date(admin.createdAt).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleToggleStatus(admin.id)}
                      disabled={admin.email === 'superadmin@goa.gov.in'}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        admin.email === 'superadmin@goa.gov.in'
                          ? 'opacity-50 cursor-not-allowed bg-gray-100 text-gray-400'
                          : admin.status === 'active'
                          ? 'bg-red-50 text-red-600 hover:bg-red-100'
                          : 'bg-green-50 text-green-600 hover:bg-green-100'
                      }`}
                      title={admin.email === 'superadmin@goa.gov.in' ? 'Cannot modify primary super admin' : ''}
                    >
                      {admin.status === 'active' ? (
                        <>
                          <PowerOff size={16} />
                          <span className="text-sm">Deactivate</span>
                        </>
                      ) : (
                        <>
                          <Power size={16} />
                          <span className="text-sm">Activate</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Create Admin Modal */}
      {showCreateModal && (
        <CreateAdminModal
          departments={departments}
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleCreateSuccess}
        />
      )}
    </div>
  );
}

interface CreateAdminModalProps {
  departments: any[];
  onClose: () => void;
  onSuccess: () => void;
}

function CreateAdminModal({ departments, onClose, onSuccess }: CreateAdminModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'department_admin' as 'super_admin' | 'department_admin',
    departmentId: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState('');

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let password = '';
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData({ ...formData, password });
    setGeneratedPassword(password);
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      newErrors.email = 'Invalid email address';
    }

    const existingAdmins = JSON.parse(localStorage.getItem('adminUsers') || '[]');
    if (existingAdmins.some((a: AdminUser) => a.email === formData.email)) {
      newErrors.email = 'Email already exists';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.role === 'department_admin' && !formData.departmentId) {
      newErrors.departmentId = 'Please select a department';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const admins = JSON.parse(localStorage.getItem('adminUsers') || '[]');
      const selectedDept = departments.find(d => d.id === formData.departmentId);
      
      const newAdmin: AdminUser = {
        id: `ADMIN${String(admins.length + 1).padStart(3, '0')}`,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role,
        departmentId: formData.role === 'department_admin' ? formData.departmentId : undefined,
        departmentName: formData.role === 'department_admin' ? selectedDept?.name : undefined,
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: localStorage.getItem('superAdminName') || 'Super Admin'
      };

      admins.push(newAdmin);
      localStorage.setItem('adminUsers', JSON.stringify(admins));

      // Simulate sending email
      console.log('Email sent to:', newAdmin.email);
      console.log('Credentials:', {
        email: newAdmin.email,
        password: newAdmin.password,
        role: newAdmin.role,
        department: newAdmin.departmentName
      });

      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => {
        onSuccess();
      }, 3000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl mb-2">Admin Account Created!</h2>
          <p className="text-gray-600 mb-6">
            Login credentials have been sent to <strong>{formData.email}</strong>
          </p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
            <p className="text-sm text-blue-800 mb-2">Email sent with:</p>
            <div className="text-left space-y-1 text-sm">
              <p className="text-gray-700">Email: {formData.email}</p>
              <p className="text-gray-700">Password: {formData.password}</p>
              <p className="text-gray-700">Role: {formData.role === 'super_admin' ? 'Super Admin' : 'Department Admin'}</p>
              {formData.role === 'department_admin' && (
                <p className="text-gray-700">Department: {departments.find(d => d.id === formData.departmentId)?.name}</p>
              )}
            </div>
          </div>
          <div className="inline-block">
            <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl">Create Admin Account</h2>
            <p className="text-sm text-gray-600 mt-1">Add a new administrator to the system</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setFormData({ ...formData, role: 'super_admin', departmentId: '' })}
                className={`p-4 border-2 rounded-lg transition-all ${
                  formData.role === 'super_admin'
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <Shield size={24} className={formData.role === 'super_admin' ? 'text-purple-600' : 'text-gray-400'} />
                <p className="font-medium mt-2">Super Admin</p>
                <p className="text-xs text-gray-600 mt-1">Full system access</p>
              </button>
              <button
                onClick={() => setFormData({ ...formData, role: 'department_admin' })}
                className={`p-4 border-2 rounded-lg transition-all ${
                  formData.role === 'department_admin'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <User size={24} className={formData.role === 'department_admin' ? 'text-blue-600' : 'text-gray-400'} />
                <p className="font-medium mt-2">Department Admin</p>
                <p className="text-xs text-gray-600 mt-1">Department-specific access</p>
              </button>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.name ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Enter full name"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.email ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="admin@example.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Department (only for department admin) */}
          {formData.role === 'department_admin' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Assign Department *</label>
              <select
                value={formData.departmentId}
                onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.departmentId ? 'border-red-500' : 'border-gray-200'
                }`}
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
              {errors.departmentId && <p className="text-red-500 text-xs mt-1">{errors.departmentId}</p>}
            </div>
          )}

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={`flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.password ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="Enter password"
              />
              <button
                onClick={generatePassword}
                className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <Key size={16} />
                Generate
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Info Banner */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex gap-3">
              <Mail size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900 font-medium mb-1">Email Notification</p>
                <p className="text-sm text-blue-700">
                  Login credentials will be automatically sent to the admin's email address after account creation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating...
              </>
            ) : (
              <>Create Admin Account</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}