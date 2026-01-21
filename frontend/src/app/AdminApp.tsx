import { useState, useEffect } from 'react';
import { AdminLoginScreen } from './components/admin/AdminLoginScreen';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ComplaintReviewScreen } from './components/admin/ComplaintReviewScreen';
import SuperAdminApp from './SuperAdminApp';

export default function AdminApp({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'super_admin' | 'department_admin' | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'review'>('dashboard');
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);

  useEffect(() => {
    // Check if super admin is authenticated
    const superAdminAuth = localStorage.getItem('isSuperAdminAuthenticated');
    if (superAdminAuth === 'true') {
      setUserRole('super_admin');
      setIsAuthenticated(true);
      return;
    }

    // Check if department admin is authenticated
    const deptAdminAuth = localStorage.getItem('isAdminAuthenticated');
    if (deptAdminAuth === 'true') {
      setUserRole('department_admin');
      setIsAuthenticated(true);
      return;
    }
  }, []);

  const handleLoginSuccess = (role: 'super_admin' | 'department_admin', userData: any) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const handleBackToPortalSelector = () => {
    // Reload the page to go back to portal selector
    window.location.reload();
  };

  const handleLogout = () => {
    if (userRole === 'super_admin') {
      localStorage.removeItem('isSuperAdminAuthenticated');
      localStorage.removeItem('superAdminEmail');
      localStorage.removeItem('superAdminName');
    } else if (userRole === 'department_admin') {
      localStorage.removeItem('isAdminAuthenticated');
      localStorage.removeItem('adminEmail');
      localStorage.removeItem('adminName');
      localStorage.removeItem('adminDepartment');
      localStorage.removeItem('adminDepartmentId');
    }
    setIsAuthenticated(false);
    setUserRole(null);
    setCurrentScreen('dashboard');
  };

  const handleReviewComplaint = (complaint: any) => {
    setSelectedComplaint(complaint);
    setCurrentScreen('review');
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
    setSelectedComplaint(null);
  };

  const handleActionComplete = () => {
    setCurrentScreen('dashboard');
    setSelectedComplaint(null);
  };

  if (!isAuthenticated) {
    return <AdminLoginScreen onLoginSuccess={handleLoginSuccess} onBack={handleBackToPortalSelector} />;
  }

  // If super admin, redirect to SuperAdminApp
  if (userRole === 'super_admin') {
    return <SuperAdminApp />;
  }

  // Department admin flow
  if (currentScreen === 'review' && selectedComplaint) {
    return (
      <ComplaintReviewScreen
        complaint={selectedComplaint}
        onBack={handleBackToDashboard}
        onActionComplete={handleActionComplete}
      />
    );
  }

  return (
    <AdminDashboard
      onReviewComplaint={handleReviewComplaint}
      onLogout={handleLogout}
      refreshTrigger={refreshTrigger}
    />
  );
}