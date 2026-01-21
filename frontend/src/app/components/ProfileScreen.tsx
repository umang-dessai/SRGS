import { Camera, Mail, Phone, MapPin, Calendar, Edit2, ChevronRight, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { BanStatusCard } from './BanStatusCard';
import { AppealSubmissionModal } from './AppealSubmissionModal';
import { getUserComplaints } from '@/utils/mockDataManager';

interface ProfileScreenProps {
  onNavigateToUpdateDetails: () => void;
  userStatus?: 'active' | 'warned' | 'banned';
}

export function ProfileScreen({ onNavigateToUpdateDetails, userStatus = 'active' }: ProfileScreenProps) {
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [userComplaints, setUserComplaints] = useState<any[]>([]);
  
  // Get user data from localStorage
  const userName = localStorage.getItem('userName') || 'User';
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
  const userPhone = localStorage.getItem('userPhone') || '+1234567890';
  const userId = localStorage.getItem('userId') || 'USER001';
  
  // Debug logging
  console.log('ProfileScreen - userId:', userId);
  console.log('ProfileScreen - userName:', userName);
  
  // Get user profile from citizenProfiles
  const citizenProfiles = JSON.parse(localStorage.getItem('citizenProfiles') || '[]');
  console.log('ProfileScreen - citizenProfiles:', citizenProfiles);
  const userProfile = citizenProfiles.find((u: any) => u.id === userId) || {
    address: 'Address not available',
    ward: 'Ward not available',
    district: 'District not available',
    memberSince: '2024-01-01',
    misuseScore: 0
  };
  console.log('ProfileScreen - userProfile:', userProfile);

  // Load user complaints
  useEffect(() => {
    console.log('ProfileScreen - loading complaints for userId:', userId);
    const complaints = getUserComplaints(userId);
    console.log('ProfileScreen - loaded complaints:', complaints.length);
    setUserComplaints(complaints);
  }, [userId]);

  // Get active ban if exists
  const getActiveBan = () => {
    const misuseData = JSON.parse(localStorage.getItem('userMisuseData') || '{}');
    const activeBan = misuseData.banHistory?.find((ban: any) => {
      if (ban.status !== 'active') return false;
      const endDate = new Date(ban.endDate);
      return endDate > new Date();
    });
    return activeBan || null;
  };

  const activeBan = getActiveBan();

  const handleAppealSubmitSuccess = () => {
    // Refresh the page or update state
    window.location.reload();
  };

  const statusConfig = {
    active: {
      icon: CheckCircle,
      text: 'Active',
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200'
    },
    warned: {
      icon: AlertTriangle,
      text: 'Warned',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      border: 'border-orange-200'
    },
    banned: {
      icon: AlertCircle,
      text: 'Banned',
      color: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200'
    }
  };

  const status = statusConfig[userStatus];
  const StatusIcon = status.icon;

  return (
    <div className="px-4 py-6 max-w-md mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-blue-50">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-3xl text-blue-600">{userName.split(' ').map(n => n[0]).join('').toUpperCase()}</span>
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg">
              <Camera size={16} />
            </button>
          </div>
          <h2 className="mb-1">{userName}</h2>
          <p className="text-gray-500 text-sm mb-3">Citizen ID: {userId}</p>
          
          {/* Account Status */}
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${status.bg} border ${status.border}`}>
            <StatusIcon size={16} className={status.color} />
            <span className={`text-sm ${status.color}`}>Account {status.text}</span>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-blue-50">
        <div className="flex items-center justify-between mb-4">
          <h3>Personal Information</h3>
          <button 
            onClick={onNavigateToUpdateDetails}
            className="text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit2 size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={18} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-sm">{userEmail}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone size={18} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="text-sm">{userPhone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">Address</p>
              <p className="text-sm">{userProfile.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar size={18} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">Member Since</p>
              <p className="text-sm">{new Date(userProfile.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Stats */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-blue-50">
        <h3 className="mb-4">Account Statistics</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl text-blue-600 mb-1">{userComplaints.length}</p>
            <p className="text-xs text-gray-500">Total Grievances</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-green-600 mb-1">{userComplaints.filter(c => c.status === 'resolved').length}</p>
            <p className="text-xs text-gray-500">Resolved</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-orange-600 mb-1">{userComplaints.filter(c => ['submitted', 'under-review', 'in-progress'].includes(c.status)).length}</p>
            <p className="text-xs text-gray-500">Pending</p>
          </div>
        </div>
      </div>

      {/* Ban Status & Misuse Score */}
      <div className="mb-6">
        <BanStatusCard onSubmitAppeal={() => setShowAppealModal(true)} />
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button 
          onClick={onNavigateToUpdateDetails}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-between"
        >
          <span>Update Details</span>
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Appeal Submission Modal */}
      {showAppealModal && activeBan && (
        <AppealSubmissionModal
          banId={activeBan.id}
          banReason={activeBan.reason}
          onClose={() => setShowAppealModal(false)}
          onSubmitSuccess={handleAppealSubmitSuccess}
        />
      )}
    </div>
  );
}