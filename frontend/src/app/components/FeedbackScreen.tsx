import { useState } from 'react';
import { ArrowLeft, Star, CheckCircle2, AlertCircle, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { addComplaintFeedback, submitReopenRequest } from '@/utils/mockDataManager';

interface FeedbackScreenProps {
  complaint: any;
  onBack: () => void;
  onSubmit: (feedbackData: FeedbackData) => void;
}

interface FeedbackData {
  rating: number;
  comments: string;
  satisfied: boolean;
  reopenReason?: string;
}

export function FeedbackScreen({ complaint, onBack, onSubmit }: FeedbackScreenProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comments, setComments] = useState('');
  const [satisfied, setSatisfied] = useState<boolean | null>(null);
  const [reopenReason, setReopenReason] = useState('');
  const [showPhotoComparison, setShowPhotoComparison] = useState(true);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock before/after photos (in real app, these would come from complaint data)
  const beforePhotos = complaint.photos || [];
  const afterPhotos = generateMockAfterPhotos(beforePhotos.length);

  const handleSubmit = () => {
    const newErrors: { [key: string]: string } = {};

    if (rating === 0) {
      newErrors.rating = 'Please provide a rating';
    }

    if (comments.trim().length < 10) {
      newErrors.comments = 'Please provide at least 10 characters of feedback';
    }

    if (satisfied === null) {
      newErrors.satisfied = 'Please indicate if you are satisfied with the resolution';
    }

    if (satisfied === false && reopenReason.trim().length < 20) {
      newErrors.reopenReason = 'Please provide a detailed reason (minimum 20 characters)';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const feedbackData: FeedbackData = {
        rating,
        comments,
        satisfied: satisfied!,
        reopenReason: satisfied === false ? reopenReason : undefined
      };

      // Persist to centralized complaints store
      addComplaintFeedback(complaint.id, feedbackData.rating, feedbackData.comments);
      if (feedbackData.satisfied === false && feedbackData.reopenReason) {
        submitReopenRequest(complaint.id, feedbackData.reopenReason);
      }

      setIsSubmitting(false);
      setShowSuccess(true);

      // Send SMS/Email notification (simulated)
      console.log('Notification sent: Feedback submitted for complaint', complaint.id);

      // Navigate back after 2 seconds
      setTimeout(() => {
        onSubmit(feedbackData);
      }, 2000);
    }, 1500);
  };

  if (showSuccess) {
    return <SuccessScreen satisfied={satisfied!} complaintId={complaint.id} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Resolution Feedback</h1>
            <p className="text-blue-100 text-sm font-mono">{complaint.id}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5 pb-24">
        {/* Resolved Status Banner */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={24} className="text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-green-800 mb-1">Complaint Resolved</h3>
              <p className="text-sm text-green-700">
                Your complaint has been marked as resolved. Please review the resolution and provide your feedback.
              </p>
            </div>
          </div>
        </div>

        {/* Before/After Photo Comparison */}
        {beforePhotos.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-lg mb-4">Resolution Photos</h2>
            
            {/* Photo Comparison View */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {/* Before Photo */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Before</span>
                    <span className="text-xs text-gray-500">{currentPhotoIndex + 1} of {beforePhotos.length}</span>
                  </div>
                  <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-red-200">
                    <img
                      src={beforePhotos[currentPhotoIndex]}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-red-600 text-white text-xs rounded">
                      Before
                    </div>
                  </div>
                </div>

                {/* After Photo */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">After</span>
                    <span className="text-xs text-gray-500">{currentPhotoIndex + 1} of {afterPhotos.length}</span>
                  </div>
                  <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-green-200">
                    <img
                      src={afterPhotos[currentPhotoIndex]}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-green-600 text-white text-xs rounded">
                      After
                    </div>
                  </div>
                </div>
              </div>

              {/* Photo Navigation */}
              {beforePhotos.length > 1 && (
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setCurrentPhotoIndex(Math.max(0, currentPhotoIndex - 1))}
                    disabled={currentPhotoIndex === 0}
                    className="p-2 rounded-lg bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <div className="flex gap-2">
                    {beforePhotos.map((_: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPhotoIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentPhotoIndex ? 'bg-blue-600 w-6' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentPhotoIndex(Math.min(beforePhotos.length - 1, currentPhotoIndex + 1))}
                    disabled={currentPhotoIndex === beforePhotos.length - 1}
                    className="p-2 rounded-lg bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Rating Section */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg mb-3">Rate the Resolution</h2>
          <p className="text-sm text-gray-600 mb-4">How satisfied are you with the complaint resolution?</p>
          
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <Star
                  size={40}
                  className={`${
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-500">
              {rating === 0 && 'Tap to rate'}
              {rating === 1 && 'Poor'}
              {rating === 2 && 'Fair'}
              {rating === 3 && 'Good'}
              {rating === 4 && 'Very Good'}
              {rating === 5 && 'Excellent'}
            </p>
          </div>
          
          {errors.rating && <p className="text-red-500 text-xs mt-2 text-center">{errors.rating}</p>}
        </div>

        {/* Feedback Comments */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg mb-3">Your Feedback</h2>
          <label className="block text-sm text-gray-600 mb-2">
            Share your experience and suggestions
            <span className="text-gray-400 ml-2">({comments.length}/500)</span>
          </label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value.slice(0, 500))}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] ${
              errors.comments ? 'border-red-500' : 'border-gray-200'
            }`}
            placeholder="Please describe your experience with the resolution process, quality of work, and any suggestions for improvement..."
          />
          {errors.comments && <p className="text-red-500 text-xs mt-1">{errors.comments}</p>}
        </div>

        {/* Satisfaction Question */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg mb-3">Are you satisfied with the resolution?</h2>
          <p className="text-sm text-gray-600 mb-4">
            This helps us improve our service and take appropriate action if needed.
          </p>
          
          <div className="space-y-3">
            <button
              onClick={() => setSatisfied(true)}
              className={`w-full p-4 border-2 rounded-lg transition-all ${
                satisfied === true
                  ? 'border-green-600 bg-green-50'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  satisfied === true
                    ? 'border-green-600 bg-green-600'
                    : 'border-gray-300'
                }`}>
                  {satisfied === true && <CheckCircle2 size={16} className="text-white" />}
                </div>
                <div className="text-left flex-1">
                  <p className="font-medium text-gray-900">Yes, I'm satisfied</p>
                  <p className="text-sm text-gray-600">The issue has been resolved to my satisfaction</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setSatisfied(false)}
              className={`w-full p-4 border-2 rounded-lg transition-all ${
                satisfied === false
                  ? 'border-orange-600 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  satisfied === false
                    ? 'border-orange-600 bg-orange-600'
                    : 'border-gray-300'
                }`}>
                  {satisfied === false && <AlertCircle size={16} className="text-white" />}
                </div>
                <div className="text-left flex-1">
                  <p className="font-medium text-gray-900">No, I'm not satisfied</p>
                  <p className="text-sm text-gray-600">I would like to reopen this complaint</p>
                </div>
              </div>
            </button>
          </div>
          
          {errors.satisfied && <p className="text-red-500 text-xs mt-2">{errors.satisfied}</p>}
        </div>

        {/* Reopen Reason (shown only if not satisfied) */}
        {satisfied === false && (
          <div className="bg-orange-50 rounded-xl border border-orange-200 p-5">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-orange-800 mb-1">Reopen Complaint</h3>
                <p className="text-sm text-orange-700">
                  Please provide a detailed reason for reopening this complaint.
                </p>
              </div>
            </div>
            
            <label className="block text-sm text-gray-700 mb-2">
              Reason for Reopening *
              <span className="text-gray-400 ml-2">({reopenReason.length}/500)</span>
            </label>
            <textarea
              value={reopenReason}
              onChange={(e) => setReopenReason(e.target.value.slice(0, 500))}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[100px] ${
                errors.reopenReason ? 'border-red-500' : 'border-orange-200'
              }`}
              placeholder="Describe why you are not satisfied and what needs to be addressed (minimum 20 characters)..."
            />
            {errors.reopenReason && <p className="text-red-500 text-xs mt-1">{errors.reopenReason}</p>}
          </div>
        )}

        {/* Submit Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="max-w-md mx-auto space-y-2">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Feedback</span>
              )}
            </button>
            <button
              onClick={onBack}
              className="w-full py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessScreen({ satisfied, complaintId }: { satisfied: boolean; complaintId: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center">
        <div className={`w-20 h-20 ${satisfied ? 'bg-green-100' : 'bg-orange-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
          {satisfied ? (
            <CheckCircle2 size={40} className="text-green-600" />
          ) : (
            <AlertCircle size={40} className="text-orange-600" />
          )}
        </div>
        
        <h2 className="text-2xl mb-2">
          {satisfied ? 'Thank You!' : 'Reopen Request Submitted'}
        </h2>
        
        <p className="text-gray-600 mb-6">
          {satisfied
            ? 'Your feedback has been submitted.'
            : 'Your reopen request has been submitted and will be reviewed by the department.'}
        </p>

        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg mb-6">
          <p className="text-sm text-gray-600 mb-1">Complaint ID</p>
          <p className="text-lg text-gray-900 font-mono">{complaintId}</p>
          <p className="text-sm text-gray-600 mt-2">
            Status: <span className={`font-medium ${satisfied ? 'text-green-600' : 'text-orange-600'}`}>
              {satisfied ? 'Feedback Submitted' : 'Pending Review'}
            </span>
          </p>
        </div>

        <div className="p-3 bg-green-50 border border-green-200 rounded-lg mb-6">
          <p className="text-sm text-green-600">
            ✓ {satisfied ? 'Confirmation email sent' : 'Team has been notified'}
          </p>
        </div>

        <p className="text-sm text-gray-500">
          Redirecting you back...
        </p>
      </div>
    </div>
  );
}

// Helper function to generate mock after photos
function generateMockAfterPhotos(count: number): string[] {
  // In a real app, these would come from the backend/admin uploads
  const mockAfterPhotos = [
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=400&h=400&fit=crop'
  ];
  
  return Array(count).fill(null).map((_, i) => mockAfterPhotos[i % mockAfterPhotos.length]);
}
