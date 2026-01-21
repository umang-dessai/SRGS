import { useState, useEffect } from 'react';
import { SuperAdminLoginScreen } from './components/superadmin/SuperAdminLoginScreen';
import { SuperAdminDashboard } from './components/superadmin/SuperAdminDashboard';
import { DepartmentManagementScreen } from './components/superadmin/DepartmentManagementScreen';
import { AdminManagementScreen } from './components/superadmin/AdminManagementScreen';
import { BanAppealManagementScreen } from './components/superadmin/BanAppealManagementScreen';
import { AnalyticsInsightsScreen } from './components/superadmin/AnalyticsInsightsScreen';
import { CreateDepartmentModal } from './components/superadmin/CreateDepartmentModal';
import { UpdateDepartmentModal } from './components/superadmin/UpdateDepartmentModal';
import { CategoryManagementModal } from './components/superadmin/CategoryManagementModal';
import { initializeTestData, isTestDataInitialized } from '@/utils/testDataInitializer';

interface Department {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  categories: any[];
  createdAt: string;
  updatedAt: string;
}

export default function SuperAdminApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'departments' | 'admins' | 'appeals' | 'analytics'>('dashboard');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  useEffect(() => {
    const authStatus = localStorage.getItem('isSuperAdminAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      
      // Initialize test data on first load
      if (!isTestDataInitialized()) {
        initializeTestData();
      }
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const handleBackToPortalSelector = () => {
    // Reload the page to go back to portal selector
    window.location.reload();
  };

  const handleLogout = () => {
    localStorage.removeItem('isSuperAdminAuthenticated');
    localStorage.removeItem('superAdminEmail');
    localStorage.removeItem('superAdminName');
    setIsAuthenticated(false);
    setCurrentScreen('dashboard');
  };

  const handleNavigateToDepartments = () => {
    setCurrentScreen('departments');
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
  };

  const handleCreateDepartment = () => {
    setShowCreateModal(true);
  };

  const handleUpdateDepartment = (department: Department) => {
    setSelectedDepartment(department);
    setShowUpdateModal(true);
  };

  const handleManageCategories = (department: Department) => {
    setSelectedDepartment(department);
    setShowCategoryModal(true);
  };

  const handleModalSuccess = () => {
    // Force refresh of the current screen
    setCurrentScreen('dashboard');
    setTimeout(() => {
      setCurrentScreen('departments');
    }, 0);
  };

  if (!isAuthenticated) {
    return <SuperAdminLoginScreen onLoginSuccess={handleLoginSuccess} onBack={handleBackToPortalSelector} />;
  }

  return (
    <>
      {currentScreen === 'dashboard' && (
        <SuperAdminDashboard
          onNavigateToDepartments={handleNavigateToDepartments}
          onNavigateToAdmins={() => setCurrentScreen('admins')}
          onNavigateToAppeals={() => setCurrentScreen('appeals')}
          onNavigateToAnalytics={() => setCurrentScreen('analytics')}
          onLogout={handleLogout}
        />
      )}

      {currentScreen === 'departments' && (
        <DepartmentManagementScreen
          onBack={handleBackToDashboard}
          onCreateDepartment={handleCreateDepartment}
          onUpdateDepartment={handleUpdateDepartment}
          onManageCategories={handleManageCategories}
        />
      )}

      {currentScreen === 'admins' && (
        <AdminManagementScreen
          onBack={handleBackToDashboard}
        />
      )}

      {currentScreen === 'appeals' && (
        <BanAppealManagementScreen
          onBack={handleBackToDashboard}
        />
      )}

      {currentScreen === 'analytics' && (
        <AnalyticsInsightsScreen
          onBack={handleBackToDashboard}
        />
      )}

      {/* Modals */}
      <CreateDepartmentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={handleModalSuccess}
      />

      <UpdateDepartmentModal
        isOpen={showUpdateModal}
        department={selectedDepartment}
        onClose={() => {
          setShowUpdateModal(false);
          setSelectedDepartment(null);
        }}
        onSuccess={handleModalSuccess}
      />

      <CategoryManagementModal
        isOpen={showCategoryModal}
        department={selectedDepartment}
        onClose={() => {
          setShowCategoryModal(false);
          setSelectedDepartment(null);
        }}
        onSuccess={handleModalSuccess}
      />
    </>
  );
}