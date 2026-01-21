import { ArrowLeft, MapPin, Clock, CheckCircle2, XCircle, AlertCircle, MessageSquare, Calendar, Ban, AlertTriangle, TrendingUp } from 'lucide-react';
import { getComplaintById } from '@/utils/mockDataManager';
import { useState, useEffect } from 'react';

interface ComplaintDetailsScreenProps {
  complaint: any;
  onBack: () => void;
  onProvideFeedback?: (complaint: any) => void;
  onReopenComplaint?: (complaint: any) => void;
}

export function ComplaintDetailsScreen({ complaint: initialComplaint, onBack, onProvideFeedback, onReopenComplaint }: ComplaintDetailsScreenProps) {
  const [complaint, setComplaint] = useState(initialComplaint);

  // Refresh complaint data from centralized storage
  useEffect(() => {
    const refreshComplaint = () => {
      const updated = getComplaintById(initialComplaint.id);
      if (updated) {
        setComplaint(updated);
      }
    };

    refreshComplaint();

    // Listen for storage events to refresh when complaint changes
    const handleStorageChange = () => {
      refreshComplaint();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [initialComplaint.id]);

  // Check user ban status
  const userBanStatus = localStorage.getItem('userBanStatus');
  const banReason = localStorage.getItem('banReason');
  const banEndDate = localStorage.getItem('banEndDate');

  const isBanned = userBanStatus === 'active';
  const daysRemaining = banEndDate ? Math.ceil((new Date(banEndDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : 0;

  // Check if complaint is resolved and feedback not yet provided
  const isResolved = complaint.status?.toLowerCase() === 'resolved';
  const hasFeedback = complaint.feedback !== undefined;
  const canProvideFeedback = isResolved && !hasFeedback;

  // SLA Calculation
  const getSLAInfo = () => {
    const slaSettings = JSON.parse(localStorage.getItem('slaSettings') || '{"defaultSLADays": 7}');
    const slaDays = slaSettings.defaultSLADays || 7;
    
    const submittedDate = new Date(complaint.submittedAt || complaint.date);
    const expectedResolutionDate = new Date(submittedDate);
    expectedResolutionDate.setDate(expectedResolutionDate.getDate() + slaDays);
    
    const now = new Date();
    const timeRemaining = expectedResolutionDate.getTime() - now.getTime();
    const daysRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60 * 24));
    const hoursRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60));
    
    const isBreach = daysRemaining < 0 && !isResolved;
    const isNearBreach = daysRemaining <= 2 && daysRemaining > 0 && !isResolved;
    
    return {
      slaDays,
      expectedResolutionDate,
      daysRemaining,
      hoursRemaining,
      isBreach,
      isNearBreach,
      timeElapsed: Math.ceil((now.getTime() - submittedDate.getTime()) / (1000 * 60 * 60 * 24))
    };
  };

  const slaInfo = getSLAInfo();

  // Get status icon and color
  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case 'submitted':
      case 'in progress':
        return {
          icon: Clock,
          color: 'text-orange-600',
          bg: 'bg-orange-100',
          label: status
        };
      case 'resolved':
        return {
          icon: CheckCircle2,
          color: 'text-green-600',
          bg: 'bg-green-100',
          label: 'Resolved'
        };
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bg: 'bg-red-100',
          label: 'Rejected'
        };
      default:
        return {
          icon: AlertCircle,
          color: 'text-gray-600',
          bg: 'bg-gray-100',
          label: status
        };
    }
  };

  const statusConfig = getStatusConfig(complaint.status || 'In Progress');
  const StatusIcon = statusConfig.icon;

  // Safe date helper
  const getSafeDate = (dateValue: any): string => {
    if (!dateValue) return new Date().toISOString();
    const date = new Date(dateValue);
    return isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
  };

  // Get actual timeline from complaint data
  const timeline = complaint.timeline || [];

  // Mock admin updates
  const adminUpdates = [
    {
      id: 1,
      date: getSafeDate(new Date(new Date(getSafeDate(complaint.createdAt || complaint.submittedAt)).getTime() + 2 * 60 * 60 * 1000).toISOString()),
      admin: 'Department Admin',
      message: 'Complaint has been acknowledged and assigned to field team for inspection.'
    },
    {
      id: 2,
      date: getSafeDate(new Date(new Date(getSafeDate(complaint.createdAt || complaint.submittedAt)).getTime() + 24 * 60 * 60 * 1000).toISOString()),
      admin: 'Field Officer',
      message: 'Site inspection completed. Issue verified and work order issued.'
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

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
            <h1 className="text-xl">Complaint Details</h1>
            <p className="text-blue-100 text-sm font-mono">{complaint.id}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2">
          <div className={`inline-flex items-center gap-2 px-4 py-2 ${statusConfig.bg} ${statusConfig.color} rounded-full`}>
            <StatusIcon size={18} />
            <span className="text-sm font-medium">{statusConfig.label}</span>
          </div>
        </div>
      </div>

      {/* Ban Status Warning */}
      {isBanned && (
        <div className="bg-red-50 border-l-4 border-red-600 p-4 m-4 rounded-lg">
          <div className="flex items-start gap-3">
            <Ban size={24} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-medium text-red-800 mb-1">Account Suspended</h3>
              <p className="text-sm text-red-700 mb-2">{banReason}</p>
              <p className="text-xs text-red-600">
                Remaining duration: <span className="font-medium">{daysRemaining} days</span>
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="p-4 space-y-4 pb-20">
        {/* SLA Information Card */}
        {!isResolved && (
          <div className={`rounded-xl shadow-sm p-5 ${
            slaInfo.isBreach
              ? 'bg-red-50 border-2 border-red-200'
              : slaInfo.isNearBreach
              ? 'bg-orange-50 border-2 border-orange-200'
              : 'bg-blue-50 border-2 border-blue-200'
          }`}>
            <div className="flex items-start gap-3 mb-3">
              {slaInfo.isBreach ? (
                <AlertTriangle size={24} className="text-red-600 flex-shrink-0" />
              ) : slaInfo.isNearBreach ? (
                <Clock size={24} className="text-orange-600 flex-shrink-0" />
              ) : (
                <TrendingUp size={24} className="text-blue-600 flex-shrink-0" />
              )}
              <div className="flex-1">
                <h3 className={`font-medium mb-1 ${
                  slaInfo.isBreach
                    ? 'text-red-900'
                    : slaInfo.isNearBreach
                    ? 'text-orange-900'
                    : 'text-blue-900'
                }`}>
                  {slaInfo.isBreach
                    ? 'SLA Breach - Overdue'
                    : slaInfo.isNearBreach
                    ? 'Approaching Deadline'
                    : 'Expected Resolution Time'}
                </h3>
                <p className={`text-sm ${
                  slaInfo.isBreach
                    ? 'text-red-700'
                    : slaInfo.isNearBreach
                    ? 'text-orange-700'
                    : 'text-blue-700'
                }`}>
                  {slaInfo.isBreach ? (
                    <>
                      This complaint is overdue by <strong>{Math.abs(slaInfo.daysRemaining)} days</strong>. 
                      It has been escalated to senior management.
                    </>
                  ) : slaInfo.isNearBreach ? (
                    <>
                      Expected resolution in <strong>{slaInfo.daysRemaining} day{slaInfo.daysRemaining !== 1 ? 's' : ''}</strong> 
                      {slaInfo.hoursRemaining < 48 && ` (${slaInfo.hoursRemaining} hours)`}
                    </>
                  ) : (
                    <>
                      Expected resolution in <strong>{slaInfo.daysRemaining} days</strong>
                    </>
                  )}
                </p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className={slaInfo.isBreach ? 'text-red-600' : slaInfo.isNearBreach ? 'text-orange-600' : 'text-blue-600'}>
                  {slaInfo.timeElapsed} of {slaInfo.slaDays} days elapsed
                </span>
                <span className={slaInfo.isBreach ? 'text-red-600' : slaInfo.isNearBreach ? 'text-orange-600' : 'text-blue-600'}>
                  {Math.min(Math.round((slaInfo.timeElapsed / slaInfo.slaDays) * 100), 100)}%
                </span>
              </div>
              <div className="w-full bg-white rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    slaInfo.isBreach
                      ? 'bg-red-600'
                      : slaInfo.isNearBreach
                      ? 'bg-orange-500'
                      : 'bg-blue-600'
                  }`}
                  style={{ width: `${Math.min((slaInfo.timeElapsed / slaInfo.slaDays) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`p-3 rounded-lg ${
                slaInfo.isBreach
                  ? 'bg-red-100'
                  : slaInfo.isNearBreach
                  ? 'bg-orange-100'
                  : 'bg-blue-100'
              }`}>
                <p className={`text-xs mb-1 ${
                  slaInfo.isBreach
                    ? 'text-red-600'
                    : slaInfo.isNearBreach
                    ? 'text-orange-600'
                    : 'text-blue-600'
                }`}>
                  Expected By
                </p>
                <p className={`text-sm font-medium ${
                  slaInfo.isBreach
                    ? 'text-red-900'
                    : slaInfo.isNearBreach
                    ? 'text-orange-900'
                    : 'text-blue-900'
                }`}>
                  {slaInfo.expectedResolutionDate.toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                slaInfo.isBreach
                  ? 'bg-red-100'
                  : slaInfo.isNearBreach
                  ? 'bg-orange-100'
                  : 'bg-blue-100'
              }`}>
                <p className={`text-xs mb-1 ${
                  slaInfo.isBreach
                    ? 'text-red-600'
                    : slaInfo.isNearBreach
                    ? 'text-orange-600'
                    : 'text-blue-600'
                }`}>
                  SLA Target
                </p>
                <p className={`text-sm font-medium ${
                  slaInfo.isBreach
                    ? 'text-red-900'
                    : slaInfo.isNearBreach
                    ? 'text-orange-900'
                    : 'text-blue-900'
                }`}>
                  {slaInfo.slaDays} Days
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SLA Resolved Status */}
        {isResolved && (
          <div className="bg-green-50 border-2 border-green-200 rounded-xl shadow-sm p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-green-600 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-medium text-green-900 mb-1">
                  Resolved {slaInfo.timeElapsed < slaInfo.slaDays ? 'Within SLA' : 'After SLA'}
                </h3>
                <p className="text-sm text-green-700">
                  Complaint was resolved in <strong>{slaInfo.timeElapsed} days</strong>
                  {slaInfo.timeElapsed < slaInfo.slaDays && (
                    <span> ({slaInfo.slaDays - slaInfo.timeElapsed} days before deadline)</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Basic Info Card */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg mb-3">Complaint Information</h2>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500 mb-1">Department</p>
              <p className="text-gray-900">{complaint.department}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Category</p>
              <p className="text-gray-900">{complaint.customCategory || complaint.category}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Description</p>
              <p className="text-gray-900">{complaint.description}</p>
            </div>

            {complaint.landmark && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Landmark</p>
                <p className="text-gray-900">{complaint.landmark}</p>
              </div>
            )}

            <div>
              <p className="text-sm text-gray-500 mb-1">Submitted On</p>
              <p className="text-gray-900">{formatDateTime(complaint.createdAt)}</p>
            </div>

            {complaint.flagStatus && complaint.flagStatus !== 'valid' && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-orange-600">
                  <span className="font-medium">Verification Status: </span>
                  {complaint.flagStatus === 'review' ? 'Under Review' : 'Flagged for Verification'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Photos */}
        {complaint.photos && complaint.photos.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-lg mb-3">Photos</h2>
            <div className="grid grid-cols-2 gap-3">
              {complaint.photos.map((photo: string, index: number) => (
                <img
                  key={index}
                  src={photo}
                  alt={`Evidence ${index + 1}`}
                  className="w-full aspect-square object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg mb-4">Status Timeline</h2>
          
          <div className="space-y-4">
            {timeline.map((item: any, index: number) => (
              <div key={index} className="flex gap-4">
                {/* Timeline Line */}
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.completed ? 'bg-blue-600' : 'bg-gray-200'
                  }`}>
                    {item.completed ? (
                      <CheckCircle2 size={20} className="text-white" />
                    ) : (
                      <Clock size={20} className="text-gray-400" />
                    )}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className={`w-0.5 flex-1 min-h-[40px] ${
                      item.completed ? 'bg-blue-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <h3 className={`font-medium mb-1 ${item.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                    {item.status}
                  </h3>
                  <p className={`text-sm mb-1 ${item.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                    {item.description}
                  </p>
                  {item.timestamp && (
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar size={12} />
                      <span>{formatDateTime(item.timestamp)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Admin Updates */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={20} className="text-blue-600" />
            <h2 className="text-lg">Admin Updates</h2>
          </div>
          
          {adminUpdates.length > 0 ? (
            <div className="space-y-4">
              {adminUpdates.map((update) => (
                <div key={update.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-sm text-gray-900">{update.admin}</p>
                    <p className="text-xs text-gray-500">{formatDateTime(update.date)}</p>
                  </div>
                  <p className="text-sm text-gray-700">{update.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MessageSquare size={48} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No admin updates yet</p>
              <p className="text-gray-400 text-xs mt-1">Updates will appear here as your complaint is processed</p>
            </div>
          )}
        </div>

        {/* Location Map */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={20} className="text-blue-600" />
            <h2 className="text-lg">Complaint Location</h2>
          </div>

          {/* Simulated Map */}
          <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 mb-4">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
              {/* Grid lines to simulate map */}
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>
              
              {/* Location marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <MapPin size={40} className="text-red-600 drop-shadow-lg" fill="currentColor" />
                  <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200">
                    <p className="text-xs text-gray-600">Complaint Location</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Address:</span>
              <span className="text-gray-900 text-right">{complaint.location?.address || 'Panaji, Goa, India'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Coordinates:</span>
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
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <button
            onClick={onBack}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to My Complaints
          </button>
          {onProvideFeedback && canProvideFeedback && (
            <button
              onClick={() => onProvideFeedback(complaint)}
              className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors mt-3"
            >
              Provide Feedback
            </button>
          )}
          {onReopenComplaint && !isResolved && (
            <button
              onClick={() => onReopenComplaint(complaint)}
              className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors mt-3"
            >
              Reopen Complaint
            </button>
          )}
        </div>
      </div>
    </div>
  );
}