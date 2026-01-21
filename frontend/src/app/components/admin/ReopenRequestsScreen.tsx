import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, CheckCircle, XCircle, Clock, Image as ImageIcon, FileText, AlertCircle } from 'lucide-react';
import { getAllComplaints, reviewReopenRequest } from '@/utils/mockDataManager';

interface ReopenRequest {
  id: string;
  complaintId: string;
  originalComplaint: any;
  reason: string;
  additionalDetails: string;
  photos: string[];
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  submittedBy: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNotes?: string;
}

interface ReopenRequestsScreenProps {
  onBack: () => void;
}

export function ReopenRequestsScreen({ onBack }: ReopenRequestsScreenProps) {
  const [requests, setRequests] = useState<ReopenRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<ReopenRequest | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    const allComplaints = getAllComplaints();
    const adminDepartmentId = localStorage.getItem('adminDepartmentId');

    const filteredByDept = adminDepartmentId
      ? allComplaints.filter((c: any) => c.departmentId === adminDepartmentId)
      : allComplaints;

    const reopenRequests: ReopenRequest[] = filteredByDept
      .filter((c: any) => c.reopenRequest && c.reopenRequest.status)
      .map((c: any) => ({
        id: `REOPEN_${c.id}`,
        complaintId: c.id,
        originalComplaint: {
          id: c.id,
          title: c.title,
          department: c.department,
          category: c.category,
          status: c.status,
          resolvedDate: c.resolvedAt || null,
        },
        reason: c.reopenRequest?.reason || '',
        additionalDetails: '',
        photos: [],
        status: c.reopenRequest?.status || 'pending',
        submittedAt: c.reopenRequest?.submittedAt || c.updatedAt || c.submittedAt,
        submittedBy: c.userName || c.userEmail || 'Citizen',
        reviewedAt: c.reopenRequest?.reviewedAt,
        reviewedBy: c.reopenRequest?.reviewedBy,
        reviewNotes: c.reopenRequest?.reviewNotes,
      }));

    setRequests(reopenRequests);
  };

  const handleReviewRequest = (request: ReopenRequest) => {
    setSelectedRequest(request);
    setShowReviewModal(true);
  };

  const handleApproveRequest = (request: ReopenRequest, notes: string) => {
    reviewReopenRequest(request.complaintId, true, notes);
    loadRequests();
    setShowReviewModal(false);
    setSelectedRequest(null);
  };

  const handleRejectRequest = (request: ReopenRequest, notes: string) => {
    reviewReopenRequest(request.complaintId, false, notes);
    loadRequests();
    setShowReviewModal(false);
    setSelectedRequest(null);
  };

  const getFilteredRequests = () => {
    let filtered = requests;

    if (filter !== 'all') {
      filtered = filtered.filter(r => r.status === filter);
    }

    if (searchQuery) {
      filtered = filtered.filter(r =>
        r.complaintId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.reason.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered.sort((a, b) => 
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  };

  const filteredRequests = getFilteredRequests();
  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    approved: requests.filter(r => r.status === 'approved').length,
    rejected: requests.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl mb-1">Reopen Requests</h1>
              <p className="text-blue-100 text-sm">Review complaints reopening requests</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-blue-100 mb-1">Total</p>
              <p className="text-2xl">{stats.total}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-blue-100 mb-1">Pending</p>
              <p className="text-2xl">{stats.pending}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-blue-100 mb-1">Approved</p>
              <p className="text-2xl">{stats.approved}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-blue-100 mb-1">Rejected</p>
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
                placeholder="Search by complaint ID or reason..."
                className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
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

        {/* Requests List */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <FileText size={48} className="text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg mb-2 text-gray-900">No requests found</h3>
              <p className="text-gray-600 text-sm">
                {filter === 'pending'
                  ? 'No pending reopen requests at the moment.'
                  : 'No reopen requests match your criteria.'}
              </p>
            </div>
          ) : (
            filteredRequests.map(request => (
              <div
                key={request.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg text-gray-900">#{request.complaintId}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        request.status === 'pending'
                          ? 'bg-orange-100 text-orange-700'
                          : request.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {request.status === 'pending' ? (
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            Pending Review
                          </span>
                        ) : request.status === 'approved' ? (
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
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Submitted by:</strong> {request.submittedBy} • 
                      <span className="ml-1">
                        {new Date(request.submittedAt).toLocaleString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Original Complaint Info */}
                <div className="p-4 bg-gray-50 rounded-lg mb-4">
                  <p className="text-sm text-gray-600 mb-2"><strong>Original Complaint:</strong></p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500">Department</p>
                      <p className="text-gray-900">{request.originalComplaint.department}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Category</p>
                      <p className="text-gray-900">{request.originalComplaint.category}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Original Status</p>
                      <p className="text-gray-900">{request.originalComplaint.status}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Resolved On</p>
                      <p className="text-gray-900">
                        {request.originalComplaint.resolvedDate ? new Date(request.originalComplaint.resolvedDate).toLocaleDateString('en-GB') : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reopen Reason */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Reason for Reopening:</p>
                  <p className="text-sm text-gray-900 mb-2">{request.reason}</p>
                  {request.additionalDetails && (
                    <>
                      <p className="text-sm font-medium text-gray-700 mb-1 mt-3">Additional Details:</p>
                      <p className="text-sm text-gray-600">{request.additionalDetails}</p>
                    </>
                  )}
                </div>

                {/* Photos */}
                {request.photos && request.photos.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <ImageIcon size={16} />
                      Supporting Photos ({request.photos.length})
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {request.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Evidence ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border border-gray-200"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Review Info */}
                {request.status !== 'pending' && (
                  <div className={`p-4 rounded-lg mb-4 ${
                    request.status === 'approved' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                  }`}>
                    <p className={`text-sm font-medium mb-1 ${
                      request.status === 'approved' ? 'text-green-900' : 'text-red-900'
                    }`}>
                      {request.status === 'approved' ? 'Approved' : 'Rejected'} by {request.reviewedBy}
                    </p>
                    <p className={`text-xs mb-2 ${
                      request.status === 'approved' ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {request.reviewedAt && new Date(request.reviewedAt).toLocaleString('en-GB')}
                    </p>
                    {request.reviewNotes && (
                      <p className={`text-sm ${
                        request.status === 'approved' ? 'text-green-800' : 'text-red-800'
                      }`}>
                        <strong>Notes:</strong> {request.reviewNotes}
                      </p>
                    )}
                  </div>
                )}

                {/* Actions */}
                {request.status === 'pending' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleReviewRequest(request)}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Review Request
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedRequest && (
        <ReviewModal
          request={selectedRequest}
          onApprove={handleApproveRequest}
          onReject={handleRejectRequest}
          onClose={() => {
            setShowReviewModal(false);
            setSelectedRequest(null);
          }}
        />
      )}
    </div>
  );
}

interface ReviewModalProps {
  request: ReopenRequest;
  onApprove: (request: ReopenRequest, notes: string) => void;
  onReject: (request: ReopenRequest, notes: string) => void;
  onClose: () => void;
}

function ReviewModal({ request, onApprove, onReject, onClose }: ReviewModalProps) {
  const [notes, setNotes] = useState('');
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);

  const handleSubmit = () => {
    if (!decision) return;
    
    if (decision === 'approve') {
      onApprove(request, notes);
    } else {
      onReject(request, notes);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl mb-1">Review Reopen Request</h2>
          <p className="text-sm text-gray-600">#{request.complaintId}</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Reason:</strong> {request.reason}
            </p>
            {request.additionalDetails && (
              <p className="text-sm text-blue-800 mt-2">
                {request.additionalDetails}
              </p>
            )}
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
                <p className="font-medium mt-2">Approve</p>
                <p className="text-xs text-gray-600 mt-1">Reopen the complaint</p>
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
                <p className="font-medium mt-2">Reject</p>
                <p className="text-xs text-gray-600 mt-1">Keep complaint closed</p>
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review Notes {decision === 'reject' && '*'}
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              placeholder={decision === 'reject' ? 'Please provide a reason for rejection' : 'Add any notes or comments (optional)'}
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
            disabled={!decision || (decision === 'reject' && !notes.trim())}
            className={`px-6 py-2 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              decision === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {decision === 'approve' ? 'Approve Request' : 'Reject Request'}
          </button>
        </div>
      </div>
    </div>
  );
}
