import { useState } from 'react';
import { X, FileText, Send, CheckCircle } from 'lucide-react';

interface AppealSubmissionModalProps {
  banId: string;
  banReason: string;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export function AppealSubmissionModal({ banId, banReason, onClose, onSubmitSuccess }: AppealSubmissionModalProps) {
  const [appealReason, setAppealReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    setError('');

    if (appealReason.trim().length < 50) {
      setError('Please provide a detailed explanation (minimum 50 characters)');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Get current misuse data
      const misuseData = JSON.parse(localStorage.getItem('userMisuseData') || '{}');
      
      // Create new appeal
      const newAppeal = {
        id: `APPEAL${Date.now()}`,
        banId: banId,
        reason: appealReason.trim(),
        status: 'pending' as const,
        submittedAt: new Date().toISOString(),
        submittedBy: localStorage.getItem('userName') || 'User'
      };

      // Add to appeals array
      if (!misuseData.appeals) {
        misuseData.appeals = [];
      }
      misuseData.appeals.push(newAppeal);

      // Save updated data
      localStorage.setItem('userMisuseData', JSON.stringify(misuseData));

      // Add to super admin appeals queue
      const adminAppeals = JSON.parse(localStorage.getItem('banAppeals') || '[]');
      adminAppeals.push({
        ...newAppeal,
        userId: localStorage.getItem('userId') || 'USER001',
        userName: localStorage.getItem('userName') || 'User',
        userEmail: localStorage.getItem('userEmail') || 'user@example.com',
        banReason: banReason,
        banStartDate: misuseData.banHistory?.find((b: any) => b.id === banId)?.startDate || new Date().toISOString(),
        banEndDate: misuseData.banHistory?.find((b: any) => b.id === banId)?.endDate || new Date().toISOString(),
        misuseScore: misuseData.misuseScore || 0
      });
      localStorage.setItem('banAppeals', JSON.stringify(adminAppeals));

      // Send notification to super admin
      const adminNotifications = JSON.parse(localStorage.getItem('superAdminNotifications') || '[]');
      adminNotifications.unshift({
        id: `NOTIF${Date.now()}`,
        type: 'appeal_submitted',
        title: 'New Ban Appeal Submitted',
        message: `${localStorage.getItem('userName') || 'User'} has submitted an appeal for review`,
        appealId: newAppeal.id,
        timestamp: new Date().toISOString(),
        isRead: false
      });
      localStorage.setItem('superAdminNotifications', JSON.stringify(adminNotifications));

      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => {
        onSubmitSuccess();
        onClose();
      }, 2000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl mb-3">Appeal Submitted!</h2>
          <p className="text-gray-600 mb-2">
            Your appeal has been submitted successfully and is now under review by the Super Admin.
          </p>
          <p className="text-sm text-gray-500">
            You will be notified once a decision is made.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <FileText size={24} className="text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl">Submit Appeal</h2>
              <p className="text-sm text-gray-600">Request to lift your account ban</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Ban Information */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="font-medium text-red-900 mb-1">Current Ban Reason</h3>
            <p className="text-sm text-red-700">{banReason}</p>
          </div>

          {/* Instructions */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Appeal Guidelines</h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Provide a clear and honest explanation</li>
              <li>Explain why you believe the ban should be lifted</li>
              <li>Commit to following community guidelines</li>
              <li>One appeal is allowed per ban period</li>
              <li>Review typically takes 2-3 business days</li>
            </ul>
          </div>

          {/* Appeal Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Why should your ban be lifted? *
            </label>
            <textarea
              value={appealReason}
              onChange={(e) => setAppealReason(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[200px] ${
                error ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Explain your situation in detail. Be honest and specific about why you believe the ban should be reconsidered. Acknowledge any mistakes and explain how you'll ensure compliance with community guidelines going forward."
            />
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">
                {appealReason.length} / 500 characters (minimum 50)
              </p>
              <p className={`text-xs ${
                appealReason.length >= 50 ? 'text-green-600' : 'text-gray-500'
              }`}>
                {appealReason.length >= 50 ? '✓ Sufficient detail' : 'More detail needed'}
              </p>
            </div>
          </div>

          {/* Important Notice */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-medium text-yellow-900 mb-1">Important Notice</h3>
            <p className="text-sm text-yellow-800">
              Submitting false information or repeated frivolous appeals may result in extended ban duration. 
              Be truthful and respectful in your appeal.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || appealReason.length < 50}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Submitting...
              </>
            ) : (
              <>
                <Send size={18} />
                Submit Appeal
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
