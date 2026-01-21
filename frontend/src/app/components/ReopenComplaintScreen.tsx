import { useState } from 'react';
import { ArrowLeft, AlertCircle, FileText, CheckCircle, Camera, X } from 'lucide-react';

interface ReopenComplaintScreenProps {
  complaint: any;
  onBack: () => void;
  onSubmitSuccess: () => void;
}

export function ReopenComplaintScreen({ complaint, onBack, onSubmitSuccess }: ReopenComplaintScreenProps) {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [reason, setReason] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const reasonOptions = [
    'Issue not resolved',
    'Problem occurred again',
    'Incomplete work',
    'Poor quality of work',
    'Different issue at same location',
    'Other (specify below)'
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPhotos: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPhotos.push(reader.result as string);
          if (newPhotos.length === files.length) {
            setPhotos([...photos, ...newPhotos].slice(0, 4));
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!reason) {
      newErrors.reason = 'Please select a reason for reopening';
    }

    if (reason === 'Other (specify below)' && additionalDetails.trim().length < 10) {
      newErrors.additionalDetails = 'Please provide detailed explanation (at least 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setStep('processing');

    setTimeout(() => {
      // Create reopen request
      const reopenRequests = JSON.parse(localStorage.getItem('reopenRequests') || '[]');
      
      const newRequest = {
        id: `REOPEN${String(reopenRequests.length + 1).padStart(4, '0')}`,
        complaintId: complaint.id,
        originalComplaint: complaint,
        reason: reason,
        additionalDetails: additionalDetails,
        photos: photos,
        status: 'pending',
        submittedAt: new Date().toISOString(),
        submittedBy: localStorage.getItem('userName') || 'Citizen'
      };

      reopenRequests.push(newRequest);
      localStorage.setItem('reopenRequests', JSON.stringify(reopenRequests));

      // Add notification
      const notifications = JSON.parse(localStorage.getItem('userNotifications') || '[]');
      notifications.unshift({
        id: `NOTIF${Date.now()}`,
        complaintId: complaint.id,
        title: 'Reopen Request Submitted',
        message: 'Your request to reopen this complaint has been submitted and is under review.',
        type: 'info',
        isRead: false,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('userNotifications', JSON.stringify(notifications));

      setStep('success');
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl mb-3">Request Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Your reopen request has been submitted successfully. The admin will review it shortly.
          </p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-6 text-left">
            <p className="text-sm text-blue-900 mb-2">
              <strong>Complaint ID:</strong> #{complaint.id}
            </p>
            <p className="text-sm text-blue-900 mb-2">
              <strong>Reason:</strong> {reason}
            </p>
            <p className="text-sm text-blue-700">
              You'll be notified once the admin reviews your request.
            </p>
          </div>
          <button
            onClick={onSubmitSuccess}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Complaint Details
          </button>
        </div>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl mb-2">Submitting Request...</h2>
          <p className="text-gray-600">
            Please wait while we process your reopen request.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl mb-1">Reopen Complaint</h1>
            <p className="text-blue-100 text-sm">#{complaint.id}</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        {/* Original Complaint Info */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-medium text-gray-900 mb-2">Original Complaint</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Department:</span>
              <span className="text-gray-900">{complaint.department}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Category:</span>
              <span className="text-gray-900">{complaint.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Resolved On:</span>
              <span className="text-gray-900">
                {complaint.resolvedDate ? new Date(complaint.resolvedDate).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                }) : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Reopen Form */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg mb-6">
            <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-orange-900 font-medium mb-1">Important Notice</p>
              <p className="text-sm text-orange-800">
                Reopen requests will be reviewed by the department admin. Please provide clear reasons and evidence.
              </p>
            </div>
          </div>

          {/* Reason Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Reason for Reopening *
            </label>
            <div className="space-y-2">
              {reasonOptions.map(option => (
                <button
                  key={option}
                  onClick={() => setReason(option)}
                  className={`w-full text-left px-4 py-3 border-2 rounded-lg transition-all ${
                    reason === option
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      reason === option
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {reason === option && (
                        <CheckCircle size={16} className="text-white" />
                      )}
                    </div>
                    <span className={reason === option ? 'text-blue-900 font-medium' : 'text-gray-700'}>
                      {option}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            {errors.reason && (
              <p className="text-red-500 text-sm mt-2">{errors.reason}</p>
            )}
          </div>

          {/* Additional Details */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Details {reason === 'Other (specify below)' && '*'}
            </label>
            <textarea
              value={additionalDetails}
              onChange={(e) => setAdditionalDetails(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] ${
                errors.additionalDetails ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Provide more details about why you want to reopen this complaint..."
            />
            {errors.additionalDetails && (
              <p className="text-red-500 text-sm mt-1">{errors.additionalDetails}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              {additionalDetails.length} characters
            </p>
          </div>

          {/* Photo Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Supporting Photos (Optional)
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Upload photos showing the current issue (max 4 photos)
            </p>

            {photos.length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-3">
                {photos.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo}
                      alt={`Photo ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => handleRemovePhoto(index)}
                      className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {photos.length < 4 && (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                <Camera size={32} className="text-gray-400 mb-2" />
                <span className="text-sm text-gray-600">Click to upload photos</span>
                <span className="text-xs text-gray-500 mt-1">
                  {4 - photos.length} more {4 - photos.length === 1 ? 'photo' : 'photos'} allowed
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <FileText size={20} />
          Submit Reopen Request
        </button>

        {/* Info Box */}
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>What happens next?</strong>
          </p>
          <ul className="text-sm text-blue-800 mt-2 space-y-1 list-disc list-inside">
            <li>Your request will be sent to the department admin</li>
            <li>Admin will review the reasons and evidence</li>
            <li>You'll be notified of the decision within 2-3 working days</li>
            <li>If approved, the complaint status will change to "In Progress"</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
