import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StatsCard } from './components/StatsCard';
import { GrievanceCard, Grievance } from './components/GrievanceCard';
import { CategoryButton } from './components/CategoryButton';
import { SubmitComplaintFlow } from './components/SubmitComplaintFlow';
import { GrievanceDetailModal } from './components/GrievanceDetailModal';
import { SideMenu } from './components/SideMenu';
import { ProfileScreen } from './components/ProfileScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { MyGrievancesScreen } from './components/MyGrievancesScreen';
import { ComplaintDetailsScreen } from './components/ComplaintDetailsScreen';
import { FeedbackScreen } from './components/FeedbackScreen';
import { UpdateDetailsScreen } from './components/UpdateDetailsScreen';
import { ChangePasswordScreen } from './components/ChangePasswordScreen';
import { UpdatePhoneScreen } from './components/UpdatePhoneScreen';
import { UpdateEmailScreen } from './components/UpdateEmailScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { RegistrationOTPScreen } from './components/RegistrationOTPScreen';
import { NotificationCenterScreen } from './components/NotificationCenterScreen';
import { initializeTestData, isTestDataInitialized } from '@/utils/testDataInitializer';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Plus,
  Wrench,
  Droplet,
  Zap,
  Trash2,
  Construction,
  MoreHorizontal
} from 'lucide-react';

const mockGrievances: Grievance[] = [
  {
    id: 'GRV2024001',
    title: 'Street Light Not Working',
    category: 'Infrastructure',
    status: 'in-progress',
    date: '14 Dec 2024',
    description: 'The street light near Block A, Street 5 has not been working for the past week, causing inconvenience during night time.'
  },
  {
    id: 'GRV2024002',
    title: 'Water Supply Issue',
    category: 'Water',
    status: 'pending',
    date: '13 Dec 2024',
    description: 'Irregular water supply in Ward 3. Water is available only for 2 hours in the morning.'
  },
  {
    id: 'GRV2024003',
    title: 'Road Repair Required',
    category: 'Roads',
    status: 'resolved',
    date: '10 Dec 2024',
    description: 'Large potholes on Main Road causing accidents and vehicle damage. Immediate repair needed.'
  },
  {
    id: 'GRV2024004',
    title: 'Garbage Collection Delay',
    category: 'Sanitation',
    status: 'pending',
    date: '12 Dec 2024',
    description: 'Garbage has not been collected for 3 days in our locality, creating hygiene issues.'
  }
];

export default function CitizenApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authScreen, setAuthScreen] = useState<'login' | 'register' | 'otp'>('login');
  const [registrationData, setRegistrationData] = useState<{ name: string; email: string; phone: string; password: string } | null>(null);
  const [grievances, setGrievances] = useState<Grievance[]>(mockGrievances);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');

  // Check authentication status on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
    
    // Ensure test data is initialized
    if (!isTestDataInitialized()) {
      initializeTestData();
    }
  }, []);

  const handleBackToPortalSelector = () => {
    // Reload the page to go back to portal selector
    window.location.reload();
  };

  const stats = {
    total: grievances.length,
    pending: grievances.filter(g => g.status === 'pending').length,
    resolved: grievances.filter(g => g.status === 'resolved').length,
    rejected: grievances.filter(g => g.status === 'rejected').length
  };

  const handleSubmitComplaintSuccess = (complaintId: string) => {
    console.log('CitizenApp - handleSubmitComplaintSuccess called with:', complaintId);
    // Close the modal - the form will reset automatically via useEffect
    setIsSubmitModalOpen(false);
    
    // Optionally switch to My Complaints screen to show the new complaint
    setCurrentScreen('grievances');
  };

  const handleGrievanceClick = (grievance: Grievance) => {
    setSelectedGrievance(grievance);
    setIsDetailModalOpen(true);
  };

  const handleComplaintClick = (complaint: any) => {
    setSelectedComplaint(complaint);
    setCurrentScreen('complaintDetails');
  };

  const handleProvideFeedback = (complaint: any) => {
    setSelectedComplaint(complaint);
    setCurrentScreen('feedback');
  };

  const handleFeedbackSubmit = (feedbackData: any) => {
    // Refresh complaints and go back to grievances
    setCurrentScreen('grievances');
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleRegisterSuccess = (data: { name: string; email: string; phone: string; password: string }) => {
    setRegistrationData(data);
    setAuthScreen('otp');
  };

  const handleOTPVerificationSuccess = () => {
    setIsAuthenticated(true);
    setAuthScreen('login');
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userPhone');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
    setAuthScreen('login');
    setCurrentScreen('home');
    setIsMenuOpen(false);
  };

  // Show authentication screens if not authenticated
  if (!isAuthenticated) {
    if (authScreen === 'login') {
      return <LoginScreen onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setAuthScreen('register')} onBack={handleBackToPortalSelector} />;
    } else if (authScreen === 'register') {
      return <RegisterScreen onBack={() => setAuthScreen('login')} onRegisterSuccess={handleRegisterSuccess} />;
    } else if (authScreen === 'otp' && registrationData) {
      return <RegistrationOTPScreen userData={registrationData} onVerificationSuccess={handleOTPVerificationSuccess} />;
    }
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'notifications':
        return (
          <NotificationCenterScreen
            onBack={() => setCurrentScreen('home')}
            onNavigate={(screen, data) => {
              if (screen === 'complaint-details' && data?.complaintId) {
                // Find complaint and navigate
                const allComplaints = JSON.parse(localStorage.getItem('allComplaints') || '[]');
                const complaint = allComplaints.find((c: any) => c.id === data.complaintId);
                if (complaint) {
                  setSelectedComplaint(complaint);
                  setCurrentScreen('complaintDetails');
                }
              } else if (screen === 'feedback' && data?.complaintId) {
                const allComplaints = JSON.parse(localStorage.getItem('allComplaints') || '[]');
                const complaint = allComplaints.find((c: any) => c.id === data.complaintId);
                if (complaint) {
                  setSelectedComplaint(complaint);
                  setCurrentScreen('feedback');
                }
              }
            }}
            role="citizen"
          />
        );
      case 'profile':
        return (
          <ProfileScreen 
            onNavigateToUpdateDetails={() => setCurrentScreen('updateDetails')}
            userStatus="active"
          />
        );
      case 'updateDetails':
        return (
          <UpdateDetailsScreen
            onBack={() => setCurrentScreen('profile')}
            onNavigateToChangePassword={() => setCurrentScreen('changePassword')}
            onNavigateToUpdatePhone={() => setCurrentScreen('updatePhone')}
            onNavigateToUpdateEmail={() => setCurrentScreen('updateEmail')}
          />
        );
      case 'changePassword':
        return (
          <ChangePasswordScreen
            onBack={() => setCurrentScreen('updateDetails')}
            onSuccess={() => setCurrentScreen('profile')}
          />
        );
      case 'updatePhone':
        return (
          <UpdatePhoneScreen
            onBack={() => setCurrentScreen('updateDetails')}
            onSuccess={() => setCurrentScreen('profile')}
          />
        );
      case 'updateEmail':
        return (
          <UpdateEmailScreen
            onBack={() => setCurrentScreen('updateDetails')}
            onSuccess={() => setCurrentScreen('profile')}
          />
        );
      case 'settings':
        return <SettingsScreen />;
      case 'grievances':
        return <MyGrievancesScreen grievances={grievances} onGrievanceClick={handleComplaintClick} />;
      case 'complaintDetails':
        return selectedComplaint ? (
          <ComplaintDetailsScreen complaint={selectedComplaint} onBack={() => setCurrentScreen('grievances')} onProvideFeedback={handleProvideFeedback} />
        ) : null;
      case 'feedback':
        return selectedComplaint ? (
          <FeedbackScreen complaint={selectedComplaint} onBack={() => setCurrentScreen('grievances')} onSubmit={handleFeedbackSubmit} />
        ) : null;
      case 'home':
      default:
        return (
          <main className="max-w-md mx-auto pb-24">
            {/* Welcome Section */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-b-3xl shadow-lg">
              <h2 className="mb-2">Welcome Back!</h2>
              <p className="text-blue-100 text-sm">Track and manage your grievances easily</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 p-4">
              <StatsCard icon={FileText} label="Total" value={stats.total} color="bg-blue-600" />
              <StatsCard icon={Clock} label="Pending" value={stats.pending} color="bg-blue-600" />
              <StatsCard icon={CheckCircle} label="Resolved" value={stats.resolved} color="bg-blue-600" />
              <StatsCard icon={XCircle} label="Rejected" value={stats.rejected} color="bg-blue-600" />
            </div>

            {/* Categories */}
            <div className="px-4 mb-6">
              <h3 className="mb-3">Quick Categories</h3>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                <CategoryButton icon={Wrench} label="Infrastructure" onClick={() => {}} />
                <CategoryButton icon={Droplet} label="Water" onClick={() => {}} />
                <CategoryButton icon={Zap} label="Electricity" onClick={() => {}} />
                <CategoryButton icon={Trash2} label="Sanitation" onClick={() => {}} />
                <CategoryButton icon={Construction} label="Roads" onClick={() => {}} />
                <CategoryButton icon={MoreHorizontal} label="Other" onClick={() => {}} />
              </div>
            </div>

            {/* Recent Grievances */}
            <div className="px-4">
              <div className="flex items-center justify-between mb-3">
                <h3>Recent Grievances</h3>
                <button 
                  onClick={() => setCurrentScreen('grievances')}
                  className="text-blue-600 text-sm"
                >
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {grievances.slice(0, 3).map(grievance => (
                  <GrievanceCard 
                    key={grievance.id} 
                    grievance={grievance}
                    onClick={() => handleGrievanceClick(grievance)}
                  />
                ))}
              </div>
            </div>
          </main>
        );
    }
  };

  return (
    <div className={`min-h-screen ${['updateDetails', 'changePassword', 'updatePhone', 'updateEmail', 'complaintDetails', 'feedback', 'notifications'].includes(currentScreen) ? 'bg-gray-50' : 'bg-white'}`}>
      {/* Hide main header for profile management screens, complaint details, feedback, and notifications */}
      {!['updateDetails', 'changePassword', 'updatePhone', 'updateEmail', 'complaintDetails', 'feedback', 'notifications'].includes(currentScreen) && (
        <Header onMenuClick={() => setIsMenuOpen(true)} onNotificationClick={() => setCurrentScreen('notifications')} />
      )}
      
      <SideMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)}
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        onBackToPortalSelector={handleBackToPortalSelector}
      />

      {renderScreen()}

      {/* Floating Action Button - only show on home and grievances screens */}
      {(currentScreen === 'home' || currentScreen === 'grievances') && (
        <button
          onClick={() => setIsSubmitModalOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all z-30"
        >
          <Plus size={28} />
        </button>
      )}

      {/* Modals */}
      <SubmitComplaintFlow
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onSubmit={handleSubmitComplaintSuccess}
      />

      <GrievanceDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        grievance={selectedGrievance}
      />
    </div>
  );
}