import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Building2, Edit2, Power, PowerOff, Tag, AlertCircle, CheckCircle } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  categories: Category[];
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
}

interface DepartmentManagementScreenProps {
  onBack: () => void;
  onCreateDepartment: () => void;
  onUpdateDepartment: (department: Department) => void;
  onManageCategories: (department: Department) => void;
}

export function DepartmentManagementScreen({ 
  onBack, 
  onCreateDepartment, 
  onUpdateDepartment,
  onManageCategories 
}: DepartmentManagementScreenProps) {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = () => {
    const stored = localStorage.getItem('departments');
    if (stored) {
      setDepartments(JSON.parse(stored));
    } else {
      // Initialize with default departments
      const defaultDepartments: Department[] = [
        {
          id: 'DEPT001',
          name: 'Roads & Infrastructure',
          description: 'Handles road maintenance, potholes, streetlights, and infrastructure issues',
          status: 'active',
          categories: [
            { id: 'CAT001', name: 'Potholes', description: 'Road damage and potholes', status: 'active' },
            { id: 'CAT002', name: 'Street Lights', description: 'Street lighting issues', status: 'active' },
            { id: 'CAT003', name: 'Road Construction', description: 'New road construction and widening', status: 'active' }
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'DEPT002',
          name: 'Water Supply',
          description: 'Water supply, leakage, and water quality issues',
          status: 'active',
          categories: [
            { id: 'CAT004', name: 'Water Leakage', description: 'Water pipeline leaks', status: 'active' },
            { id: 'CAT005', name: 'No Water Supply', description: 'Water supply disruptions', status: 'active' },
            { id: 'CAT006', name: 'Water Quality', description: 'Water contamination and quality', status: 'active' }
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'DEPT003',
          name: 'Sanitation & Waste',
          description: 'Garbage collection, waste management, and cleanliness',
          status: 'active',
          categories: [
            { id: 'CAT007', name: 'Garbage Collection', description: 'Garbage pickup delays', status: 'active' },
            { id: 'CAT008', name: 'Waste Disposal', description: 'Improper waste disposal', status: 'active' },
            { id: 'CAT009', name: 'Street Cleaning', description: 'Street sweeping and cleaning', status: 'active' }
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'DEPT004',
          name: 'Electricity',
          description: 'Power supply, outages, and electrical infrastructure',
          status: 'active',
          categories: [
            { id: 'CAT010', name: 'Power Outage', description: 'Electricity supply disruptions', status: 'active' },
            { id: 'CAT011', name: 'Transformer Issues', description: 'Transformer failures', status: 'active' },
            { id: 'CAT012', name: 'Street Light Repair', description: 'Electric street light repairs', status: 'active' }
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('departments', JSON.stringify(defaultDepartments));
      setDepartments(defaultDepartments);
    }
  };

  const handleToggleDepartmentStatus = (departmentId: string) => {
    const updated: Department[] = departments.map(dept => {
      if (dept.id === departmentId) {
        return {
          ...dept,
          status: dept.status === 'active' ? 'inactive' : 'active',
          updatedAt: new Date().toISOString()
        };
      }
      return dept;
    });
    setDepartments(updated);
    localStorage.setItem('departments', JSON.stringify(updated));
  };

  const getFilteredDepartments = () => {
    let filtered = departments;

    if (filterStatus !== 'all') {
      filtered = filtered.filter(d => d.status === filterStatus);
    }

    if (searchQuery) {
      filtered = filtered.filter(d =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredDepartments = getFilteredDepartments();
  const activeCount = departments.filter(d => d.status === 'active').length;
  const inactiveCount = departments.filter(d => d.status === 'inactive').length;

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
              <h1 className="text-2xl mb-1">Department Management</h1>
              <p className="text-purple-100 text-sm">Manage departments and categories</p>
            </div>
            <button
              onClick={onCreateDepartment}
              className="flex items-center gap-2 px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
            >
              <Plus size={20} />
              <span>New Department</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Total Departments</p>
              <p className="text-2xl">{departments.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Active</p>
              <p className="text-2xl">{activeCount}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Inactive</p>
              <p className="text-2xl">{inactiveCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search departments..."
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                All ({departments.length})
              </button>
              <button
                onClick={() => setFilterStatus('active')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'active' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Active ({activeCount})
              </button>
              <button
                onClick={() => setFilterStatus('inactive')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'inactive' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Inactive ({inactiveCount})
              </button>
            </div>
          </div>
        </div>

        {/* Department List */}
        <div className="space-y-4">
          {filteredDepartments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <Building2 size={48} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No departments found</p>
            </div>
          ) : (
            filteredDepartments.map(department => (
              <div
                key={department.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{department.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        department.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {department.status === 'active' ? (
                          <span className="flex items-center gap-1">
                            <CheckCircle size={12} />
                            Active
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <AlertCircle size={12} />
                            Inactive
                          </span>
                        )}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{department.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>ID: {department.id}</span>
                      <span>•</span>
                      <span>{department.categories.length} categories</span>
                      <span>•</span>
                      <span>{department.categories.filter(c => c.status === 'active').length} active</span>
                    </div>
                  </div>
                </div>

                {/* Categories Preview */}
                {department.categories.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {department.categories.slice(0, 5).map(category => (
                        <span
                          key={category.id}
                          className={`px-3 py-1 rounded-lg text-xs ${
                            category.status === 'active'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {category.name}
                        </span>
                      ))}
                      {department.categories.length > 5 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                          +{department.categories.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => onUpdateDepartment(department)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <Edit2 size={16} />
                    <span className="text-sm">Edit Details</span>
                  </button>
                  <button
                    onClick={() => onManageCategories(department)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Tag size={16} />
                    <span className="text-sm">Manage Categories</span>
                  </button>
                  <button
                    onClick={() => handleToggleDepartmentStatus(department.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ml-auto ${
                      department.status === 'active'
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-green-50 text-green-600 hover:bg-green-100'
                    }`}
                  >
                    {department.status === 'active' ? (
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
            ))
          )}
        </div>
      </div>
    </div>
  );
}
