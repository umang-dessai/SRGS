import { Search, Filter, Clock, CheckCircle, XCircle, AlertCircle, ChevronRight, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Grievance } from './GrievanceCard';
import { getUserComplaints } from '@/utils/mockDataManager';

interface MyGrievancesScreenProps {
  grievances: Grievance[];
  onGrievanceClick: (grievance: Grievance) => void;
}

export function MyGrievancesScreen({ grievances, onGrievanceClick }: MyGrievancesScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'submitted' | 'in-progress' | 'resolved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [allComplaints, setAllComplaints] = useState<any[]>([]);

  // Load complaints from centralized data manager
  useEffect(() => {
    const loadComplaints = () => {
      const userId = localStorage.getItem('userId') || 'USER001';
      const userComplaints = getUserComplaints(userId);
      setAllComplaints(userComplaints);
    };

    loadComplaints();

    // Listen for storage events to refresh when complaints change
    const handleStorageChange = () => {
      loadComplaints();
    };

    const handleComplaintUpdate = () => {
      loadComplaints();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('complaintUpdate', handleComplaintUpdate);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('complaintUpdate', handleComplaintUpdate);
    };
  }, []);

  // Normalize status for filtering
  const normalizeStatus = (status: string): string => {
    const normalized = status.toLowerCase().replace(/\s+/g, '-');
    if (normalized === 'in-progress' || normalized === 'under-review') return 'in-progress';
    if (normalized.includes('submit')) return 'submitted';
    return normalized;
  };

  const filteredGrievances = allComplaints.filter(g => {
    const normalizedStatus = normalizeStatus(g.status || 'submitted');
    const matchesFilter = selectedFilter === 'all' || normalizedStatus === selectedFilter;
    const matchesSearch = 
      (g.title || g.customCategory || g.category || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
      (g.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (g.department || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (g.id || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusCount = (status: string) => {
    return allComplaints.filter(g => normalizeStatus(g.status || 'submitted') === status).length;
  };

  const statusConfig = {
    submitted: {
      icon: Clock,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      label: 'Submitted'
    },
    'in-progress': {
      icon: AlertCircle,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      label: 'In Progress'
    },
    resolved: {
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
      label: 'Resolved'
    },
    rejected: {
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      label: 'Rejected'
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="px-4 py-6 max-w-md mx-auto">
      <h2 className="mb-6">My Grievances</h2>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search grievances..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        <button
          onClick={() => setSelectedFilter('all')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            selectedFilter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          All ({allComplaints.length})
        </button>
        <button
          onClick={() => setSelectedFilter('submitted')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            selectedFilter === 'submitted'
              ? 'bg-orange-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          Submitted ({getStatusCount('submitted')})
        </button>
        <button
          onClick={() => setSelectedFilter('in-progress')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            selectedFilter === 'in-progress'
              ? 'bg-blue-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          In Progress ({getStatusCount('in-progress')})
        </button>
        <button
          onClick={() => setSelectedFilter('resolved')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            selectedFilter === 'resolved'
              ? 'bg-green-600 text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          Resolved ({getStatusCount('resolved')})
        </button>
      </div>

      {/* Grievances List */}
      <div className="space-y-3">
        {filteredGrievances.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <FileText size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No complaints found</p>
            <p className="text-gray-400 text-xs mt-1">
              {searchQuery ? 'Try adjusting your search' : 'Your submitted complaints will appear here'}
            </p>
          </div>
        ) : (
          filteredGrievances.map(complaint => {
            const normalizedStatus = normalizeStatus(complaint.status || 'submitted');
            const config = statusConfig[normalizedStatus as keyof typeof statusConfig] || statusConfig['in-progress'];
            const StatusIcon = config.icon;

            return (
              <div
                key={complaint.id}
                onClick={() => onGrievanceClick(complaint)}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs">
                        {complaint.department}
                      </span>
                      {complaint.flagStatus && complaint.flagStatus !== 'valid' && (
                        <span className="px-2 py-0.5 bg-orange-100 text-orange-600 rounded text-xs">
                          {complaint.flagStatus === 'review' ? 'Review' : 'Flagged'}
                        </span>
                      )}
                    </div>
                    <h3 className="mb-1">{complaint.title || complaint.customCategory || complaint.category}</h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-2">{complaint.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span className="font-mono">{complaint.id}</span>
                      <span>{formatDate(complaint.submittedAt || complaint.createdAt)}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${config.bg}`}>
                      <StatusIcon size={14} className={config.color} />
                      <span className={`text-xs ${config.color}`}>{config.label}</span>
                    </div>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}