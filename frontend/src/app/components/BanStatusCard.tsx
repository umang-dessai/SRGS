import { useState } from 'react';
import { AlertTriangle, Ban, Shield, Clock, CheckCircle, XCircle, FileText } from 'lucide-react';

interface BanRecord {
  id: string;
  reason: string;
  startDate: string;
  endDate: string;
  duration: number; // in days
  status: 'active' | 'expired' | 'lifted';
  liftedBy?: string;
  liftedAt?: string;
}

interface Warning {
  id: string;
  reason: string;
  date: string;
  severity: 'low' | 'medium' | 'high';
}

interface Appeal {
  id: string;
  banId: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNotes?: string;
}

interface UserMisuseData {
  misuseScore: number;
  warnings: Warning[];
  banHistory: BanRecord[];
  appeals: Appeal[];
  lastCalculated: string;
}

interface BanStatusCardProps {
  onSubmitAppeal?: () => void;
}

export function BanStatusCard({ onSubmitAppeal }: BanStatusCardProps) {
  const [showHistory, setShowHistory] = useState(false);

  // Load user misuse data
  const getUserMisuseData = (): UserMisuseData => {
    const stored = localStorage.getItem('userMisuseData');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      misuseScore: 0,
      warnings: [],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    };
  };

  const misuseData = getUserMisuseData();
  
  // Check current ban status
  const getActiveBan = (): BanRecord | null => {
    const activeBan = misuseData.banHistory.find(ban => {
      if (ban.status !== 'active') return false;
      const endDate = new Date(ban.endDate);
      return endDate > new Date();
    });
    return activeBan || null;
  };

  const activeBan = getActiveBan();
  const isBanned = activeBan !== null;

  // Check if user can appeal
  const canAppeal = (): boolean => {
    if (!activeBan) return false;
    
    // Check if there's already a pending appeal for this ban
    const pendingAppeal = misuseData.appeals.find(
      appeal => appeal.banId === activeBan.id && appeal.status === 'pending'
    );
    
    return !pendingAppeal;
  };

  // Get status color and message
  const getStatusConfig = () => {
    if (isBanned) {
      return {
        color: 'red',
        icon: Ban,
        status: 'Account Temporarily Banned',
        message: 'Your account has been restricted due to policy violations'
      };
    }
    
    if (misuseData.misuseScore >= 50 && misuseData.misuseScore < 70) {
      return {
        color: 'orange',
        icon: AlertTriangle,
        status: 'Warning - High Misuse Score',
        message: 'Your account is at risk. Please follow community guidelines'
      };
    }
    
    if (misuseData.misuseScore >= 30 && misuseData.misuseScore < 50) {
      return {
        color: 'yellow',
        icon: AlertTriangle,
        status: 'Caution - Moderate Misuse Score',
        message: 'Please ensure your complaints are genuine and valid'
      };
    }
    
    return {
      color: 'green',
      icon: CheckCircle,
      status: 'Account in Good Standing',
      message: 'No violations detected. Keep up the good work!'
    };
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  const getRemainingBanTime = () => {
    if (!activeBan) return '';
    
    const endDate = new Date(activeBan.endDate);
    const now = new Date();
    const diffMs = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
    
    if (diffDays > 1) return `${diffDays} days`;
    if (diffHours > 1) return `${diffHours} hours`;
    return 'Less than 1 hour';
  };

  const getScoreColor = (score: number) => {
    if (score < 30) return 'bg-green-600';
    if (score < 50) return 'bg-yellow-500';
    if (score < 70) return 'bg-orange-500';
    return 'bg-red-600';
  };

  return (
    <div className="space-y-4">
      {/* Main Status Card */}
      <div className={`rounded-xl shadow-sm p-6 border-2 ${
        statusConfig.color === 'red' ? 'bg-red-50 border-red-200' :
        statusConfig.color === 'orange' ? 'bg-orange-50 border-orange-200' :
        statusConfig.color === 'yellow' ? 'bg-yellow-50 border-yellow-200' :
        'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-start gap-4">
          <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
            statusConfig.color === 'red' ? 'bg-red-100' :
            statusConfig.color === 'orange' ? 'bg-orange-100' :
            statusConfig.color === 'yellow' ? 'bg-yellow-100' :
            'bg-green-100'
          }`}>
            <StatusIcon size={28} className={
              statusConfig.color === 'red' ? 'text-red-600' :
              statusConfig.color === 'orange' ? 'text-orange-600' :
              statusConfig.color === 'yellow' ? 'text-yellow-600' :
              'text-green-600'
            } />
          </div>
          
          <div className="flex-1">
            <h3 className={`text-lg font-semibold mb-1 ${
              statusConfig.color === 'red' ? 'text-red-900' :
              statusConfig.color === 'orange' ? 'text-orange-900' :
              statusConfig.color === 'yellow' ? 'text-yellow-900' :
              'text-green-900'
            }`}>
              {statusConfig.status}
            </h3>
            <p className={`text-sm mb-3 ${
              statusConfig.color === 'red' ? 'text-red-700' :
              statusConfig.color === 'orange' ? 'text-orange-700' :
              statusConfig.color === 'yellow' ? 'text-yellow-700' :
              'text-green-700'
            }`}>
              {statusConfig.message}
            </p>

            {/* Misuse Score */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Misuse Score</span>
                <span className="text-sm font-semibold text-gray-900">{misuseData.misuseScore}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all ${getScoreColor(misuseData.misuseScore)}`}
                  style={{ width: `${Math.min(misuseData.misuseScore, 100)}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {misuseData.misuseScore < 30 ? 'Good standing' :
                 misuseData.misuseScore < 50 ? 'Caution zone' :
                 misuseData.misuseScore < 70 ? 'Warning level' :
                 'Critical level'}
              </p>
            </div>

            {/* Ban Details */}
            {isBanned && activeBan && (
              <div className="mt-4 p-4 bg-white border border-red-200 rounded-lg">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <p className="text-xs text-gray-600">Ban Reason</p>
                    <p className="text-sm font-medium text-gray-900">{activeBan.reason}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Started On</p>
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(activeBan.startDate).toLocaleDateString('en-GB')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Expires On</p>
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(activeBan.endDate).toLocaleDateString('en-GB')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Time Remaining</p>
                    <p className="text-sm font-medium text-red-600">{getRemainingBanTime()}</p>
                  </div>
                </div>

                {canAppeal() && onSubmitAppeal && (
                  <button
                    onClick={onSubmitAppeal}
                    className="w-full mt-2 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <FileText size={18} />
                    Submit Appeal
                  </button>
                )}

                {!canAppeal() && (
                  <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg text-center">
                    <p className="text-sm text-blue-800">Appeal already submitted and pending review</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History Toggle */}
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="w-full py-2 px-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
      >
        {showHistory ? 'Hide History' : 'View Warning & Ban History'}
      </button>

      {/* Warning & Ban History */}
      {showHistory && (
        <div className="space-y-4">
          {/* Warnings */}
          {misuseData.warnings.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <AlertTriangle size={18} className="text-orange-600" />
                Warning History ({misuseData.warnings.length})
              </h4>
              <div className="space-y-2">
                {misuseData.warnings.map(warning => (
                  <div key={warning.id} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{warning.reason}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {new Date(warning.date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        warning.severity === 'high' ? 'bg-red-100 text-red-700' :
                        warning.severity === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {warning.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ban History */}
          {misuseData.banHistory.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-5">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Ban size={18} className="text-red-600" />
                Ban History ({misuseData.banHistory.length})
              </h4>
              <div className="space-y-2">
                {misuseData.banHistory.map(ban => (
                  <div key={ban.id} className={`p-3 border rounded-lg ${
                    ban.status === 'active' ? 'bg-red-50 border-red-200' :
                    ban.status === 'lifted' ? 'bg-green-50 border-green-200' :
                    'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-medium text-gray-900">{ban.reason}</p>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        ban.status === 'active' ? 'bg-red-100 text-red-700' :
                        ban.status === 'lifted' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {ban.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                      <p>Duration: {ban.duration} days</p>
                      <p>Start: {new Date(ban.startDate).toLocaleDateString('en-GB')}</p>
                      <p>End: {new Date(ban.endDate).toLocaleDateString('en-GB')}</p>
                      {ban.status === 'lifted' && ban.liftedBy && (
                        <p className="col-span-2 text-green-700">Lifted by {ban.liftedBy}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {misuseData.warnings.length === 0 && misuseData.banHistory.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <Shield size={48} className="text-green-500 mx-auto mb-3" />
              <p className="text-gray-600">No warnings or bans recorded</p>
              <p className="text-sm text-gray-500 mt-1">Your account is in excellent standing!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
