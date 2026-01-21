import { useState, useEffect } from 'react';
import { LogOut, AlertCircle, Clock, CheckCircle, XCircle, Filter, Search, MapPin, Calendar, User, Flag, RefreshCw } from 'lucide-react';
import { getDepartmentComplaints, getAllComplaints } from '@/utils/mockDataManager';

interface AdminDashboardProps {
  onReviewComplaint: (complaint: any) => void;
  onLogout: () => void;
  refreshTrigger?: number;
}

export function AdminDashboard({ onReviewComplaint, onLogout, refreshTrigger = 0 }: AdminDashboardProps) {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'review' | 'in-progress' | 'need-correction'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const adminName = localStorage.getItem('adminName') || 'Admin';
  const adminDepartment = localStorage.getItem('adminDepartment') || 'All Departments';

  useEffect(() => {
    console.log('AdminDashboard - useEffect running due to refreshTrigger:', refreshTrigger);
    loadComplaints();
  }, [refreshTrigger]);

  const loadComplaints = () => {
    const adminDepartmentId = localStorage.getItem('adminDepartmentId');
    console.log('AdminDashboard - loadComplaints called, adminDepartmentId:', adminDepartmentId);
    
    if (adminDepartmentId) {
      // Department admin - only show complaints for their department
      const deptComplaints = getDepartmentComplaints(adminDepartmentId);
      console.log('AdminDashboard - department complaints loaded:', deptComplaints.length);
      setComplaints(deptComplaints);
    } else {
      // Super admin - show all complaints
      const allComplaints = getAllComplaints();
      console.log('AdminDashboard - all complaints loaded:', allComplaints.length);
      setComplaints(allComplaints);
    }
  };

  const getPendingReviewComplaints = () => {
    return complaints.filter(c => {
      const status = (c.status || 'Submitted').toLowerCase();
      return status === 'submitted' || status === 'in progress' || c.flagStatus === 'review' || c.flagStatus === 'flagged';
    });
  };

  const getFilteredComplaints = () => {
    let filtered = complaints;

    // Apply status filter
    if (filterStatus === 'pending') {
      filtered = complaints.filter(c => {
        const status = (c.status || 'Submitted').toLowerCase();
        return status === 'submitted' || c.flagStatus === 'review' || c.flagStatus === 'flagged';
      });
    } else if (filterStatus === 'review') {
      filtered = complaints.filter(c => c.flagStatus === 'review' || c.flagStatus === 'flagged');
    } else if (filterStatus === 'in-progress') {
      filtered = complaints.filter(c => (c.status || '').toLowerCase() === 'in progress');
    } else if (filterStatus === 'need-correction') {
      filtered = complaints.filter(c => (c.status || '').toLowerCase() === 'need correction');
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(c => 
        c.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.department?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const stats = {
    pending: complaints.filter(c => {
      const status = (c.status || 'Submitted').toLowerCase();
      return status === 'submitted' || c.flagStatus === 'review' || c.flagStatus === 'flagged';
    }).length,
    inProgress: complaints.filter(c => (c.status || '').toLowerCase() === 'in progress').length,
    needCorrection: complaints.filter(c => (c.status || '').toLowerCase() === 'need correction').length,
    resolved: complaints.filter(c => (c.status || '').toLowerCase() === 'resolved').length
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityBadge = (complaint: any) => {
    if (complaint.flagStatus === 'flagged') {
      return { label: 'Flagged', color: 'bg-red-100 text-red-600' };
    }
    if (complaint.flagStatus === 'review') {
      return { label: 'Review', color: 'bg-orange-100 text-orange-600' };
    }
    if (complaint.spamScore > 50) {
      return { label: 'High Spam', color: 'bg-red-100 text-red-600' };
    }
    return null;
  };

  const filteredComplaints = getFilteredComplaints();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl mb-1">Admin Dashboard</h1>
              <p className="text-blue-100 text-sm">{adminDepartment}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={loadComplaints}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                title="Refresh complaints"
              >
                <RefreshCw size={18} />
                <span className="text-sm">Refresh</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
              >
                <LogOut size={18} />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle size={18} className="text-orange-300" />
                <span className="text-xs text-blue-100">Pending Review</span>
              </div>
              <p className="text-2xl">{stats.pending}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock size={18} className="text-blue-300" />
                <span className="text-xs text-blue-100">In Progress</span>
              </div>
              <p className="text-2xl">{stats.inProgress}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <XCircle size={18} className="text-red-300" />
                <span className="text-xs text-blue-100">Need Correction</span>
              </div>
              <p className="text-2xl">{stats.needCorrection}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle size={18} className="text-green-300" />
                <span className="text-xs text-blue-100">Resolved</span>
              </div>
              <p className="text-2xl">{stats.resolved}</p>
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
                placeholder="Search by ID, department, category..."
                className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                All ({complaints.length})
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  filterStatus === 'pending' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Pending ({stats.pending})
              </button>
              <button
                onClick={() => setFilterStatus('review')}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  filterStatus === 'review' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Flagged
              </button>
              <button
                onClick={() => setFilterStatus('in-progress')}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  filterStatus === 'in-progress' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                In Progress ({stats.inProgress})
              </button>
              <button
                onClick={() => setFilterStatus('need-correction')}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  filterStatus === 'need-correction' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Need Correction ({stats.needCorrection})
              </button>
            </div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="space-y-4">
          {filteredComplaints.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <AlertCircle size={48} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No complaints found</p>
            </div>
          ) : (
            filteredComplaints.map(complaint => {
              const priorityBadge = getPriorityBadge(complaint);
              
              return (
                <div
                  key={complaint.id}
                  onClick={() => onReviewComplaint(complaint)}
                  className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-mono text-sm text-gray-600">{complaint.id}</span>
                            {priorityBadge && (
                              <span className={`px-2 py-0.5 rounded text-xs ${priorityBadge.color} flex items-center gap-1`}>
                                <Flag size={12} />
                                {priorityBadge.label}
                              </span>
                            )}
                            {complaint.spamScore !== undefined && (
                              <span className={`px-2 py-0.5 rounded text-xs ${
                                complaint.spamScore > 50 ? 'bg-red-100 text-red-600' :
                                complaint.spamScore > 30 ? 'bg-orange-100 text-orange-600' :
                                'bg-green-100 text-green-600'
                              }`}>
                                Spam: {complaint.spamScore}%
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg mb-1">{complaint.customCategory || complaint.category}</h3>
                          <p className="text-gray-600 text-sm line-clamp-2 mb-3">{complaint.description}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <User size={16} className="text-gray-400" />
                          <span>{complaint.userName || 'Citizen'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin size={16} className="text-gray-400" />
                          <span className="truncate">{complaint.landmark || 'No landmark'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar size={16} className="text-gray-400" />
                          <span>{formatDate(complaint.createdAt)}</span>
                        </div>
                        <div>
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
                            {complaint.department}
                          </span>
                        </div>
                      </div>
                    </div>

                    {complaint.photos && complaint.photos.length > 0 && (
                      <div className="flex gap-2">
                        {complaint.photos.slice(0, 2).map((photo: string, index: number) => (
                          <img
                            key={index}
                            src={photo}
                            alt="Evidence"
                            className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                          />
                        ))}
                        {complaint.photos.length > 2 && (
                          <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                            <span className="text-sm text-gray-600">+{complaint.photos.length - 2}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}