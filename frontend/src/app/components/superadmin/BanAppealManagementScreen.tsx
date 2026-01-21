import { useState, useEffect } from 'react';
import { ArrowLeft, Search, Ban, CheckCircle, XCircle, Clock, AlertTriangle, User, FileText, Shield, X } from 'lucide-react';

interface Appeal {
  id: string;
  banId: string;
  userId: string;
  userName: string;
  userEmail: string;
  reason: string;
  banReason: string;
  banStartDate: string;
  banEndDate: string;
  misuseScore: number;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNotes?: string;
}

interface BanAppealManagementScreenProps {
  onBack: () => void;
}

export function BanAppealManagementScreen({ onBack }: BanAppealManagementScreenProps) {
  const [appeals, setAppeals] = useState<Appeal[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppeal, setSelectedAppeal] = useState<Appeal | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);

  useEffect(() => {
    loadAppeals();
  }, []);

  const loadAppeals = () => {
    const stored = localStorage.getItem('banAppeals');
    if (stored) {
      setAppeals(JSON.parse(stored));
    }
  };

  const handleReviewAppeal = (appeal: Appeal) => {
    setSelectedAppeal(appeal);
    setShowReviewModal(true);
  };

  const handleApproveAppeal = (appeal: Appeal, notes: string, liftBan: boolean) => {
    // Update appeal status
    const updatedAppeals = appeals.map(a => {
      if (a.id === appeal.id) {
        return {
          ...a,
          status: 'approved' as const,
          reviewedAt: new Date().toISOString(),
          reviewedBy: localStorage.getItem('superAdminName') || 'Super Admin',
          reviewNotes: notes
        };
      }
      return a;
    });
    setAppeals(updatedAppeals);
    localStorage.setItem('banAppeals', JSON.stringify(updatedAppeals));

    // If lifting ban, update user's misuse data
    if (liftBan) {
      // In a real app, you would update the specific user's data
      // For demo, we'll update the current user if it matches
      const misuseData = JSON.parse(localStorage.getItem('userMisuseData') || '{}');
      if (misuseData.banHistory) {
        misuseData.banHistory = misuseData.banHistory.map((ban: any) => {
          if (ban.id === appeal.banId) {
            return {
              ...ban,
              status: 'lifted',
              liftedBy: localStorage.getItem('superAdminName') || 'Super Admin',
              liftedAt: new Date().toISOString()
            };
          }
          return ban;
        });
        
        // Reduce misuse score as a reward for successful appeal
        misuseData.misuseScore = Math.max(0, misuseData.misuseScore - 20);
        
        localStorage.setItem('userMisuseData', JSON.stringify(misuseData));
      }

      // Send notification to user
      const userNotifications = JSON.parse(localStorage.getItem('userNotifications') || '[]');
      userNotifications.unshift({
        id: `NOTIF${Date.now()}`,
        complaintId: '',
        title: 'Appeal Approved - Ban Lifted',
        message: `Your appeal has been approved. Your account ban has been lifted. ${notes || 'Please continue to follow community guidelines.'}`,
        type: 'reopen_approved',
        isRead: false,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('userNotifications', JSON.stringify(userNotifications));
    }

    setShowReviewModal(false);
    setSelectedAppeal(null);
  };

  const handleRejectAppeal = (appeal: Appeal, notes: string) => {
    // Update appeal status
    const updatedAppeals = appeals.map(a => {
      if (a.id === appeal.id) {
        return {
          ...a,
          status: 'rejected' as const,
          reviewedAt: new Date().toISOString(),
          reviewedBy: localStorage.getItem('superAdminName') || 'Super Admin',
          reviewNotes: notes
        };
      }
      return a;
    });
    setAppeals(updatedAppeals);
    localStorage.setItem('banAppeals', JSON.stringify(updatedAppeals));

    // Send notification to user
    const userNotifications = JSON.parse(localStorage.getItem('userNotifications') || '[]');
    userNotifications.unshift({
      id: `NOTIF${Date.now()}`,
      complaintId: '',
      title: 'Appeal Rejected',
      message: `Your appeal has been reviewed and rejected. ${notes || 'The ban will remain in effect. You may submit another appeal after the cooldown period.'}`,
      type: 'reopen_rejected',
      isRead: false,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('userNotifications', JSON.stringify(userNotifications));

    setShowReviewModal(false);
    setSelectedAppeal(null);
  };

  const getFilteredAppeals = () => {
    let filtered = appeals;

    if (filter !== 'all') {
      filtered = filtered.filter(a => a.status === filter);
    }

    if (searchQuery) {
      filtered = filtered.filter(a =>
        a.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered.sort((a, b) => 
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  };

  const filteredAppeals = getFilteredAppeals();
  const stats = {
    total: appeals.length,
    pending: appeals.filter(a => a.status === 'pending').length,
    approved: appeals.filter(a => a.status === 'approved').length,
    rejected: appeals.filter(a => a.status === 'rejected').length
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
              <h1 className="text-2xl mb-1">Ban & Appeal Management</h1>
              <p className="text-purple-100 text-sm">Review and manage user ban appeals</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Total Appeals</p>
              <p className="text-2xl">{stats.total}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Pending</p>
              <p className="text-2xl">{stats.pending}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Approved</p>
              <p className="text-2xl">{stats.approved}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Rejected</p>
              <p className="text-2xl">{stats.rejected}</p>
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
                placeholder="Search by name, email, or appeal ID..."
                className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                All ({stats.total})
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'pending' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Pending ({stats.pending})
              </button>
              <button
                onClick={() => setFilter('approved')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'approved' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Approved ({stats.approved})
              </button>
              <button
                onClick={() => setFilter('rejected')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'rejected' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Rejected ({stats.rejected})
              </button>
            </div>
          </div>
        </div>

        {/* Appeals List */}
        <div className="space-y-4">
          {filteredAppeals.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <FileText size={48} className="text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg mb-2 text-gray-900">No appeals found</h3>
              <p className="text-gray-600 text-sm">
                {filter === 'pending'
                  ? 'No pending appeals at the moment.'
                  : 'No appeals match your criteria.'}
              </p>
            </div>
          ) : (
            filteredAppeals.map(appeal => (
              <AppealCard
                key={appeal.id}
                appeal={appeal}
                onReview={() => handleReviewAppeal(appeal)}
              />
            ))
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedAppeal && (
        <ReviewAppealModal
          appeal={selectedAppeal}
          onApprove={handleApproveAppeal}
          onReject={handleRejectAppeal}
          onClose={() => {
            setShowReviewModal(false);
            setSelectedAppeal(null);
          }}
        />
      )}
    </div>
  );
}

// Appeal Card Component
interface AppealCardProps {
  appeal: Appeal;
  onReview: () => void;
}

function AppealCard({ appeal, onReview }: AppealCardProps) {
  const getDaysRemaining = () => {
    const endDate = new Date(appeal.banEndDate);
    const now = new Date();
    const diffMs = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getScoreColor = (score: number) => {
    if (score < 30) return 'text-green-600 bg-green-100';
    if (score < 50) return 'text-yellow-600 bg-yellow-100';
    if (score < 70) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
            <User size={24} className="text-purple-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg text-gray-900">{appeal.userName}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                appeal.status === 'pending'
                  ? 'bg-orange-100 text-orange-700'
                  : appeal.status === 'approved'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {appeal.status === 'pending' ? (
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    Pending Review
                  </span>
                ) : appeal.status === 'approved' ? (
                  <span className="flex items-center gap-1">
                    <CheckCircle size={12} />
                    Approved
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <XCircle size={12} />
                    Rejected
                  </span>
                )}
              </span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getScoreColor(appeal.misuseScore)}`}>
                Score: {appeal.misuseScore}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-1">{appeal.userEmail}</p>
            <p className="text-xs text-gray-500">
              Appeal ID: {appeal.id} • Submitted {new Date(appeal.submittedAt).toLocaleDateString('en-GB')}
            </p>
          </div>
        </div>
      </div>

      {/* Ban Info */}
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-2">
          <div>
            <p className="text-gray-600">Ban Reason</p>
            <p className="font-medium text-gray-900">{appeal.banReason}</p>
          </div>
          <div>
            <p className="text-gray-600">Start Date</p>
            <p className="font-medium text-gray-900">
              {new Date(appeal.banStartDate).toLocaleDateString('en-GB')}
            </p>
          </div>
          <div>
            <p className="text-gray-600">End Date</p>
            <p className="font-medium text-gray-900">
              {new Date(appeal.banEndDate).toLocaleDateString('en-GB')}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Days Remaining</p>
            <p className="font-medium text-red-600">{getDaysRemaining()} days</p>
          </div>
        </div>
      </div>

      {/* Appeal Reason */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Appeal Justification:</p>
        <p className="text-sm text-gray-600 p-3 bg-gray-50 rounded-lg border border-gray-200">
          {appeal.reason}
        </p>
      </div>

      {/* Review Info (if reviewed) */}
      {appeal.status !== 'pending' && appeal.reviewedBy && (
        <div className={`p-4 rounded-lg mb-4 ${
          appeal.status === 'approved' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <p className={`text-sm font-medium mb-1 ${
            appeal.status === 'approved' ? 'text-green-900' : 'text-red-900'
          }`}>
            {appeal.status === 'approved' ? 'Approved' : 'Rejected'} by {appeal.reviewedBy}
          </p>
          <p className={`text-xs mb-2 ${
            appeal.status === 'approved' ? 'text-green-700' : 'text-red-700'
          }`}>
            {appeal.reviewedAt && new Date(appeal.reviewedAt).toLocaleString('en-GB')}
          </p>
          {appeal.reviewNotes && (
            <p className={`text-sm ${
              appeal.status === 'approved' ? 'text-green-800' : 'text-red-800'
            }`}>
              <strong>Notes:</strong> {appeal.reviewNotes}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      {appeal.status === 'pending' && (
        <button
          onClick={onReview}
          className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
        >
          <Shield size={18} />
          Review Appeal
        </button>
      )}
    </div>
  );
}

// Review Modal Component
interface ReviewAppealModalProps {
  appeal: Appeal;
  onApprove: (appeal: Appeal, notes: string, liftBan: boolean) => void;
  onReject: (appeal: Appeal, notes: string) => void;
  onClose: () => void;
}

function ReviewAppealModal({ appeal, onApprove, onReject, onClose }: ReviewAppealModalProps) {
  const [notes, setNotes] = useState('');
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);
  const [liftBan, setLiftBan] = useState(true);

  const handleSubmit = () => {
    if (!decision) return;
    
    if (decision === 'approve') {
      onApprove(appeal, notes, liftBan);
    } else {
      onReject(appeal, notes);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl mb-1">Review Appeal</h2>
              <p className="text-sm text-gray-600">{appeal.userName} - {appeal.id}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* User Info */}
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h3 className="font-medium text-purple-900 mb-3">User Information</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-purple-700">Name</p>
                <p className="text-purple-900 font-medium">{appeal.userName}</p>
              </div>
              <div>
                <p className="text-purple-700">Email</p>
                <p className="text-purple-900 font-medium">{appeal.userEmail}</p>
              </div>
              <div>
                <p className="text-purple-700">User ID</p>
                <p className="text-purple-900 font-medium">{appeal.userId}</p>
              </div>
              <div>
                <p className="text-purple-700">Misuse Score</p>
                <p className="text-purple-900 font-medium">{appeal.misuseScore}/100</p>
              </div>
            </div>
          </div>

          {/* Ban Details */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="font-medium text-red-900 mb-3">Current Ban Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-red-700">Ban Reason</p>
                <p className="text-red-900 font-medium">{appeal.banReason}</p>
              </div>
              <div>
                <p className="text-red-700">Ban Duration</p>
                <p className="text-red-900 font-medium">
                  {Math.ceil((new Date(appeal.banEndDate).getTime() - new Date(appeal.banStartDate).getTime()) / (1000 * 60 * 60 * 24))} days
                </p>
              </div>
              <div>
                <p className="text-red-700">Start Date</p>
                <p className="text-red-900 font-medium">{new Date(appeal.banStartDate).toLocaleDateString('en-GB')}</p>
              </div>
              <div>
                <p className="text-red-700">End Date</p>
                <p className="text-red-900 font-medium">{new Date(appeal.banEndDate).toLocaleDateString('en-GB')}</p>
              </div>
            </div>
          </div>

          {/* Appeal Justification */}
          <div>
            <h3 className="font-medium text-gray-900 mb-2">Appeal Justification</h3>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900">{appeal.reason}</p>
            </div>
          </div>

          {/* Decision */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Decision *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDecision('approve')}
                className={`p-4 border-2 rounded-lg transition-all ${
                  decision === 'approve'
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <CheckCircle size={24} className={decision === 'approve' ? 'text-green-600' : 'text-gray-400'} />
                <p className="font-medium mt-2">Approve Appeal</p>
                <p className="text-xs text-gray-600 mt-1">Lift or reduce ban</p>
              </button>
              <button
                onClick={() => setDecision('reject')}
                className={`p-4 border-2 rounded-lg transition-all ${
                  decision === 'reject'
                    ? 'border-red-600 bg-red-50'
                    : 'border-gray-200 hover:border-red-300'
                }`}
              >
                <XCircle size={24} className={decision === 'reject' ? 'text-red-600' : 'text-gray-400'} />
                <p className="font-medium mt-2">Reject Appeal</p>
                <p className="text-xs text-gray-600 mt-1">Maintain ban</p>
              </button>
            </div>
          </div>

          {/* Lift Ban Option (only for approve) */}
          {decision === 'approve' && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={liftBan}
                  onChange={(e) => setLiftBan(e.target.checked)}
                  className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
                />
                <div>
                  <p className="font-medium text-green-900">Lift Ban Immediately</p>
                  <p className="text-sm text-green-700">Uncheck to approve appeal without lifting ban (warning only)</p>
                </div>
              </label>
            </div>
          )}

          {/* Review Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review Notes *
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
              placeholder="Provide detailed notes explaining your decision. This will be visible to the user."
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!decision || !notes.trim()}
            className={`px-6 py-2 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              decision === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {decision === 'approve' ? 'Approve Appeal' : 'Reject Appeal'}
          </button>
        </div>
      </div>
    </div>
  );
}
