import { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, User, Image as ImageIcon, AlertCircle, CheckCircle, XCircle, MessageSquare, Flag, Send } from 'lucide-react';
import { updateComplaintStatus, getComplaintById } from '@/utils/mockDataManager';

interface ComplaintReviewScreenProps {
  complaint: any;
  onBack: () => void;
  onActionComplete: () => void;
}

type ActionType = 'validate' | 'need-correction' | 'reject' | 'spam' | 'accept' | null;

export function ComplaintReviewScreen({ complaint, onBack, onActionComplete }: ComplaintReviewScreenProps) {
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [adminRemarks, setAdminRemarks] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const handleActionClick = (action: ActionType) => {
    setSelectedAction(action);
    setShowActionModal(true);
    setAdminRemarks('');
    setRejectionReason('');
  };

  const handleSubmitAction = () => {
    if (selectedAction === 'need-correction' && adminRemarks.trim().length < 10) {
      alert('Please provide detailed remarks (minimum 10 characters)');
      return;
    }

    if (selectedAction === 'reject' && !rejectionReason) {
      alert('Please select a rejection reason');
      return;
    }

    if (selectedAction === 'spam' && adminRemarks.trim().length < 10) {
      alert('Please provide spam details (minimum 10 characters)');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Map action to complaint status
      let newStatus: any = complaint.status;

      switch (selectedAction) {
        case 'validate':
        case 'accept':
          newStatus = 'in-progress';
          break;
        case 'reject':
          newStatus = 'rejected';
          break;
        case 'spam':
          newStatus = 'spam';
          break;
      }

      // Update complaint using centralized manager
      const success = updateComplaintStatus(
        complaint.id,
        newStatus,
        adminRemarks || rejectionReason
      );

      setIsSubmitting(false);
      setShowActionModal(false);

      if (success) {
        // Show success message and navigate back
        setTimeout(() => {
          onActionComplete();
        }, 500);
      } else {
        alert('Failed to update complaint. Please try again.');
      }
    }, 1500);
  };

  const sendUserNotification = (complaint: any, action: string, remarks: string, rejectionReason: string) => {
    // In a real app, this would send SMS/Email
    const notifications: { [key: string]: string } = {
      'validate': `Your complaint ${complaint.id} has been validated and is now in progress.`,
      'need-correction': `Your complaint ${complaint.id} needs correction. Admin remarks: ${remarks}`,
      'reject': `Your complaint ${complaint.id} has been rejected. Reason: ${rejectionReason}`,
      'spam': `Your complaint ${complaint.id} has been marked as spam.`,
      'accept': `Your complaint ${complaint.id} has been accepted and is in progress.`
    };

    console.log('SMS/Email Notification:', notifications[action]);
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

  const rejectionReasons = [
    { value: 'private-property', label: 'Private Property Issue' },
    { value: 'wrong-department', label: 'Wrong Department Selection' },
    { value: 'invalid-category', label: 'Invalid Category' },
    { value: 'duplicate', label: 'Duplicate Complaint' },
    { value: 'out-of-jurisdiction', label: 'Out of Jurisdiction' },
    { value: 'insufficient-info', label: 'Insufficient Information' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Complaint Review</h1>
            <p className="text-blue-100 text-sm font-mono">{complaint.id}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2 flex-wrap">
          {complaint.flagStatus === 'flagged' && (
            <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm flex items-center gap-1">
              <Flag size={14} />
              Flagged for Review
            </span>
          )}
          {complaint.flagStatus === 'review' && (
            <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-sm flex items-center gap-1">
              <AlertCircle size={14} />
              Needs Review
            </span>
          )}
          {complaint.spamScore !== undefined && (
            <span className={`px-3 py-1 rounded-full text-sm ${
              complaint.spamScore > 50 ? 'bg-red-500' :
              complaint.spamScore > 30 ? 'bg-orange-500' : 'bg-green-500'
            } text-white`}>
              Spam Score: {complaint.spamScore}%
            </span>
          )}
        </div>
      </div>

      <div className="p-4 space-y-4 pb-32">
        {/* Complaint Details */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg mb-4">Complaint Details</h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Department</p>
                <p className="text-gray-900">{complaint.department}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="text-gray-900">{complaint.customCategory || complaint.category}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Description</p>
              <p className="text-gray-900">{complaint.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Submitted By</p>
                <div className="flex items-center gap-2">
                  <User size={16} className="text-gray-400" />
                  <p className="text-gray-900">{complaint.userName || 'Citizen'}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Submitted On</p>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400" />
                  <p className="text-gray-900">{formatDate(complaint.createdAt)}</p>
                </div>
              </div>
            </div>

            {complaint.landmark && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Landmark</p>
                <p className="text-gray-900">{complaint.landmark}</p>
              </div>
            )}
          </div>
        </div>

        {/* Photos */}
        {complaint.photos && complaint.photos.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon size={20} className="text-blue-600" />
              <h2 className="text-lg">Uploaded Photos ({complaint.photos.length})</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {complaint.photos.map((photo: string, index: number) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={photo}
                    alt={`Evidence ${index + 1}`}
                    className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setCurrentPhotoIndex(index)}
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 text-white text-xs rounded">
                    {index + 1} / {complaint.photos.length}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Location Information */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={20} className="text-blue-600" />
            <h2 className="text-lg">Location Details</h2>
          </div>

          {/* Simulated Map */}
          <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 mb-4">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>
              
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <MapPin size={40} className="text-red-600 drop-shadow-lg" fill="currentColor" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Address:</span>
              <span className="text-gray-900 text-right">{complaint.location?.address || 'Panaji, Goa, India'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">GPS Coordinates:</span>
              <span className="text-gray-600 font-mono text-xs">
                {complaint.location?.latitude?.toFixed(6) || '15.299300'}, {complaint.location?.longitude?.toFixed(6) || '74.124000'}
              </span>
            </div>
            {complaint.landmark && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Landmark:</span>
                <span className="text-gray-900 text-right">{complaint.landmark}</span>
              </div>
            )}
          </div>

          {/* Location Verification Status */}
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm text-green-700">
                Location verified within Goa boundaries
              </span>
            </div>
          </div>
        </div>

        {/* Previous Admin Actions */}
        {complaint.adminActions && complaint.adminActions.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare size={20} className="text-blue-600" />
              <h2 className="text-lg">Admin Action History</h2>
            </div>
            
            <div className="space-y-3">
              {complaint.adminActions.map((action: any, index: number) => (
                <div key={index} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-sm">{action.adminName}</p>
                    <p className="text-xs text-gray-500">{formatDate(action.timestamp)}</p>
                  </div>
                  <p className="text-sm text-gray-700 mb-1">
                    <span className="font-medium">Action:</span> {action.action}
                  </p>
                  {action.remarks && (
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Remarks:</span> {action.remarks}
                    </p>
                  )}
                  {action.rejectionReason && (
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Reason:</span> {action.rejectionReason}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons - Fixed at Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <button
              onClick={() => handleActionClick('validate')}
              className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle size={18} />
              <span className="text-sm">Validate</span>
            </button>
            <button
              onClick={() => handleActionClick('need-correction')}
              className="px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors flex items-center justify-center gap-2"
            >
              <AlertCircle size={18} />
              <span className="text-sm">Need Correction</span>
            </button>
            <button
              onClick={() => handleActionClick('reject')}
              className="px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
            >
              <XCircle size={18} />
              <span className="text-sm">Reject</span>
            </button>
            <button
              onClick={() => handleActionClick('spam')}
              className="px-4 py-3 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors flex items-center justify-center gap-2"
            >
              <Flag size={18} />
              <span className="text-sm">Mark Spam</span>
            </button>
            <button
              onClick={() => handleActionClick('accept')}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Send size={18} />
              <span className="text-sm">Accept</span>
            </button>
          </div>
        </div>
      </div>

      {/* Action Modal */}
      {showActionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl mb-4">
                {selectedAction === 'validate' && 'Validate Complaint'}
                {selectedAction === 'need-correction' && 'Request Corrections'}
                {selectedAction === 'reject' && 'Reject Complaint'}
                {selectedAction === 'spam' && 'Mark as Spam'}
                {selectedAction === 'accept' && 'Accept Complaint'}
              </h3>

              {selectedAction === 'validate' && (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">
                      This will mark the complaint as valid and update the status to "In Progress". 
                      The user will be notified that their complaint has been validated.
                    </p>
                  </div>
                  <textarea
                    value={adminRemarks}
                    onChange={(e) => setAdminRemarks(e.target.value)}
                    placeholder="Optional remarks for the user..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[100px]"
                  />
                </div>
              )}

              {selectedAction === 'need-correction' && (
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      Request the user to provide corrections or additional information.
                    </p>
                  </div>
                  <textarea
                    value={adminRemarks}
                    onChange={(e) => setAdminRemarks(e.target.value)}
                    placeholder="Describe what needs to be corrected (required, minimum 10 characters)..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 min-h-[120px]"
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Example: "Please provide clearer photos showing the exact location of the pothole."
                  </p>
                </div>
              )}

              {selectedAction === 'reject' && (
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">
                      This complaint will be rejected and the user will be notified with the selected reason.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Select Rejection Reason *</label>
                    <select
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    >
                      <option value="">Choose a reason...</option>
                      {rejectionReasons.map(reason => (
                        <option key={reason.value} value={reason.value}>{reason.label}</option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    value={adminRemarks}
                    onChange={(e) => setAdminRemarks(e.target.value)}
                    placeholder="Additional remarks for the user (optional)..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 min-h-[100px]"
                  />
                </div>
              )}

              {selectedAction === 'spam' && (
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">
                      This complaint will be marked as spam and moved to the spam folder. 
                      The user will be notified.
                    </p>
                  </div>
                  <textarea
                    value={adminRemarks}
                    onChange={(e) => setAdminRemarks(e.target.value)}
                    placeholder="Describe why this is spam (required, minimum 10 characters)..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 min-h-[120px]"
                    required
                  />
                </div>
              )}

              {selectedAction === 'accept' && (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      This will accept the complaint and set status to "In Progress". 
                      The user will be notified that their complaint is being addressed.
                    </p>
                  </div>
                  <textarea
                    value={adminRemarks}
                    onChange={(e) => setAdminRemarks(e.target.value)}
                    placeholder="Add remarks about the action being taken (optional)..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                  />
                  <p className="text-xs text-gray-500">
                    Example: "Team assigned for pothole repair. Work will begin within 48 hours."
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowActionModal(false)}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitAction}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Confirm Action</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}