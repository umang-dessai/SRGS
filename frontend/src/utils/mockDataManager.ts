// Centralized Mock Data Manager for Smart Grievance Redressal System
// All roles (Citizen, Department Admin, Super Admin) read and write through this layer

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  title: string;
  description: string;
  category: string;
  department: string;
  departmentId: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'submitted' | 'under-review' | 'in-progress' | 'resolved' | 'rejected' | 'reopened' | 'spam';
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
    ward: string;
    district: string;
  };
  images: string[];
  submittedAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
  assignedTo?: string;
  resolvedAt?: string;
  feedback?: {
    rating: number;
    comment: string;
    submittedAt: string;
  };
  spamScore?: number;
  isSpam?: boolean;
  slaDeadline?: string;
  isOverdue?: boolean;
  reopenRequest?: {
    reason: string;
    submittedAt: string;
    status: 'pending' | 'approved' | 'rejected';
    reviewedAt?: string;
    reviewedBy?: string;
    reviewNotes?: string;
  };
}

export interface TimelineEvent {
  id: string;
  status: string;
  title: string;
  description: string;
  timestamp: string;
  adminName?: string;
  adminRemarks?: string;
  icon?: string;
}

// Get all complaints
export function getAllComplaints(): Complaint[] {
  const stored = localStorage.getItem('allComplaints');
  return stored ? JSON.parse(stored) : [];
}

// Save all complaints
export function saveAllComplaints(complaints: Complaint[]): void {
  console.log('mockDataManager - saveAllComplaints called with', complaints.length, 'complaints');
  localStorage.setItem('allComplaints', JSON.stringify(complaints));
  console.log('mockDataManager - saveAllComplaints: dispatching complaintUpdate event');
  // Trigger custom storage event to sync across components
  setTimeout(() => {
    window.dispatchEvent(new CustomEvent('complaintUpdate', { detail: { complaints } }));
    document.dispatchEvent(new CustomEvent('complaintUpdate', { detail: { complaints } }));
    // Also trigger standard storage event
    window.dispatchEvent(new Event('storage'));
  }, 100);
}

// Get complaints for a specific user
export function getUserComplaints(userId: string): Complaint[] {
  const all = getAllComplaints();
  return all.filter(c => c.userId === userId);
}

// Get complaints for a specific department
export function getDepartmentComplaints(departmentId: string): Complaint[] {
  const all = getAllComplaints();
  const filtered = all.filter(c => c.departmentId === departmentId);
  console.log(`mockDataManager - getDepartmentComplaints(${departmentId}): found ${filtered.length} complaints out of ${all.length} total`);
  return filtered;
}

// Get single complaint by ID
export function getComplaintById(id: string): Complaint | null {
  const all = getAllComplaints();
  return all.find(c => c.id === id) || null;
}

// Create new complaint
export function createComplaint(data: {
  title: string;
  description: string;
  category: string;
  department: string;
  departmentId: string;
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
    ward: string;
    district: string;
  };
  images: string[];
  priority?: 'low' | 'medium' | 'high' | 'urgent';
}): Complaint {
  console.log('mockDataManager - createComplaint called with data:', data);
  const userId = localStorage.getItem('userId') || 'USER001';
  const userName = localStorage.getItem('userName') || 'User';
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
  const userPhone = localStorage.getItem('userPhone') || '+1234567890';

  const now = new Date().toISOString();
  const complaintId = `GRV${Date.now()}`;

  // Calculate SLA deadline (example: 7 days for normal, 3 days for high, 1 day for urgent)
  const slaHours = data.priority === 'urgent' ? 24 : data.priority === 'high' ? 72 : 168;
  const slaDeadline = new Date(Date.now() + slaHours * 60 * 60 * 1000).toISOString();

  const newComplaint: Complaint = {
    id: complaintId,
    userId,
    userName,
    userEmail,
    userPhone,
    title: data.title,
    description: data.description,
    category: data.category,
    department: data.department,
    departmentId: data.departmentId,
    priority: data.priority || 'medium',
    status: 'submitted',
    location: data.location,
    images: data.images,
    submittedAt: now,
    updatedAt: now,
    slaDeadline,
    isOverdue: false,
    timeline: [
      {
        id: `TL${Date.now()}`,
        status: 'submitted',
        title: 'Complaint Submitted',
        description: 'Your complaint has been registered successfully',
        timestamp: now,
        icon: 'FileText'
      }
    ]
  };

  console.log('mockDataManager - new complaint created:', newComplaint);

  const all = getAllComplaints();
  all.push(newComplaint);
  saveAllComplaints(all);

  // Create notification for user
  addUserNotification({
    complaintId: complaintId,
    title: 'Complaint Submitted',
    message: `Your complaint "${data.title}" has been submitted successfully`,
    type: 'submitted'
  });

  // Create notification for department admin
  addAdminNotification({
    complaintId: complaintId,
    title: 'New Complaint Assigned',
    message: `New ${data.priority} priority complaint: ${data.title}`,
    type: data.priority === 'urgent' || data.priority === 'high' ? 'high_priority' : 'new_assignment'
  });

  return newComplaint;
}

// Update complaint status
export function updateComplaintStatus(
  complaintId: string,
  status: Complaint['status'],
  adminRemarks?: string
): boolean {
  const all = getAllComplaints();
  const index = all.findIndex(c => c.id === complaintId);
  
  if (index === -1) return false;

  const complaint = all[index];
  const now = new Date().toISOString();
  const adminName = localStorage.getItem('adminName') || localStorage.getItem('superAdminName') || 'Admin';

  complaint.status = status;
  complaint.updatedAt = now;

  if (status === 'resolved') {
    complaint.resolvedAt = now;
  }

  // Add timeline event
  const timelineEvent: TimelineEvent = {
    id: `TL${Date.now()}`,
    status: status,
    title: getStatusTitle(status),
    description: getStatusDescription(status),
    timestamp: now,
    adminName: adminName,
    adminRemarks: adminRemarks,
    icon: getStatusIcon(status)
  };

  complaint.timeline.push(timelineEvent);

  // Check if overdue
  if (complaint.slaDeadline && new Date(complaint.slaDeadline) < new Date() && status !== 'resolved') {
    complaint.isOverdue = true;
  }

  saveAllComplaints(all);

  // Send notification to user
  addUserNotification({
    complaintId: complaintId,
    title: `Complaint ${getStatusTitle(status)}`,
    message: `Your complaint "${complaint.title}" is now ${status.replace('-', ' ')}`,
    type: status === 'resolved' ? 'resolved' : status === 'rejected' ? 'rejected' : 'status_update'
  });

  return true;
}

// Add feedback to complaint
export function addComplaintFeedback(
  complaintId: string,
  rating: number,
  comment: string
): boolean {
  const all = getAllComplaints();
  const index = all.findIndex(c => c.id === complaintId);
  
  if (index === -1) return false;

  all[index].feedback = {
    rating,
    comment,
    submittedAt: new Date().toISOString()
  };

  saveAllComplaints(all);
  return true;
}

// Submit reopen request
export function submitReopenRequest(complaintId: string, reason: string): boolean {
  const all = getAllComplaints();
  const index = all.findIndex(c => c.id === complaintId);
  
  if (index === -1) return false;

  const complaint = all[index];
  complaint.reopenRequest = {
    reason,
    submittedAt: new Date().toISOString(),
    status: 'pending'
  };

  complaint.updatedAt = new Date().toISOString();

  saveAllComplaints(all);

  // Notify admin
  addAdminNotification({
    complaintId: complaintId,
    title: 'Reopen Request Submitted',
    message: `User requested to reopen complaint: ${complaint.title}`,
    type: 'reopen_request'
  });

  return true;
}

// Review reopen request
export function reviewReopenRequest(
  complaintId: string,
  approved: boolean,
  reviewNotes?: string
): boolean {
  const all = getAllComplaints();
  const index = all.findIndex(c => c.id === complaintId);
  
  if (index === -1 || !all[index].reopenRequest) return false;

  const complaint = all[index];
  const adminName = localStorage.getItem('adminName') || 'Admin';
  const now = new Date().toISOString();

  complaint.reopenRequest!.status = approved ? 'approved' : 'rejected';
  complaint.reopenRequest!.reviewedAt = now;
  complaint.reopenRequest!.reviewedBy = adminName;
  complaint.reopenRequest!.reviewNotes = reviewNotes;

  if (approved) {
    complaint.status = 'reopened';
    complaint.timeline.push({
      id: `TL${Date.now()}`,
      status: 'reopened',
      title: 'Complaint Reopened',
      description: 'Reopen request approved',
      timestamp: now,
      adminName: adminName,
      adminRemarks: reviewNotes,
      icon: 'RotateCcw'
    });
  }

  complaint.updatedAt = now;
  saveAllComplaints(all);

  // Notify user
  addUserNotification({
    complaintId: complaintId,
    title: approved ? 'Reopen Request Approved' : 'Reopen Request Rejected',
    message: approved 
      ? `Your reopen request for "${complaint.title}" has been approved`
      : `Your reopen request for "${complaint.title}" has been rejected`,
    type: approved ? 'reopen_approved' : 'reopen_rejected'
  });

  return true;
}

// Mark complaint as spam
export function markComplaintAsSpam(complaintId: string, reason: string): boolean {
  const all = getAllComplaints();
  const index = all.findIndex(c => c.id === complaintId);
  
  if (index === -1) return false;

  const complaint = all[index];
  complaint.status = 'spam';
  complaint.isSpam = true;
  complaint.spamScore = 95;
  complaint.updatedAt = new Date().toISOString();

  const adminName = localStorage.getItem('adminName') || 'Admin';
  complaint.timeline.push({
    id: `TL${Date.now()}`,
    status: 'spam',
    title: 'Marked as Spam',
    description: 'This complaint has been flagged as spam',
    timestamp: new Date().toISOString(),
    adminName: adminName,
    adminRemarks: reason,
    icon: 'AlertTriangle'
  });

  saveAllComplaints(all);

  // Update user's misuse score
  updateMisuseScore(complaint.userId, 15, 'Complaint marked as spam', 'high');

  return true;
}

// Notifications management
export function addUserNotification(notification: {
  complaintId?: string;
  appealId?: string;
  title: string;
  message: string;
  type: string;
}): void {
  const notifications = JSON.parse(localStorage.getItem('userNotifications') || '[]');
  notifications.unshift({
    id: `NOTIF${Date.now()}`,
    ...notification,
    isRead: false,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('userNotifications', JSON.stringify(notifications));
}

export function addAdminNotification(notification: {
  complaintId?: string;
  title: string;
  message: string;
  type: string;
}): void {
  const notifications = JSON.parse(localStorage.getItem('adminNotifications') || '[]');
  notifications.unshift({
    id: `ANOTIF${Date.now()}`,
    ...notification,
    isRead: false,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('adminNotifications', JSON.stringify(notifications));
}

export function addSuperAdminNotification(notification: {
  appealId?: string;
  title: string;
  message: string;
  type: string;
}): void {
  const notifications = JSON.parse(localStorage.getItem('superAdminNotifications') || '[]');
  notifications.unshift({
    id: `SANOTIF${Date.now()}`,
    ...notification,
    isRead: false,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('superAdminNotifications', JSON.stringify(notifications));
}

// Misuse score management
export function updateMisuseScore(
  userId: string,
  scoreIncrease: number,
  reason: string,
  severity: 'low' | 'medium' | 'high'
): void {
  const misuseData = JSON.parse(localStorage.getItem(`misuseData_${userId}`) || '{}');
  
  if (!misuseData.misuseScore) misuseData.misuseScore = 0;
  if (!misuseData.warnings) misuseData.warnings = [];
  if (!misuseData.banHistory) misuseData.banHistory = [];
  if (!misuseData.appeals) misuseData.appeals = [];

  misuseData.misuseScore = Math.min(100, misuseData.misuseScore + scoreIncrease);
  
  misuseData.warnings.push({
    id: `WARN${Date.now()}`,
    reason,
    date: new Date().toISOString(),
    severity
  });

  misuseData.lastCalculated = new Date().toISOString();

  // Check if ban threshold reached
  if (misuseData.misuseScore >= 70 && !misuseData.banHistory.some((b: any) => b.status === 'active')) {
    const duration = misuseData.misuseScore >= 95 ? 14 : misuseData.misuseScore >= 85 ? 7 : 3;
    
    misuseData.banHistory.push({
      id: `BAN${Date.now()}`,
      reason: `Misuse score threshold exceeded (${misuseData.misuseScore}/100)`,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toISOString(),
      duration,
      status: 'active'
    });

    addUserNotification({
      title: 'Account Temporarily Banned',
      message: `Your account has been banned for ${duration} days due to policy violations`,
      type: 'banned'
    });
  } else if (misuseData.misuseScore >= 50) {
    addUserNotification({
      title: 'Warning: High Misuse Score',
      message: 'Your account is at risk. Please follow community guidelines.',
      type: 'ban_warning'
    });
  }

  localStorage.setItem(`misuseData_${userId}`, JSON.stringify(misuseData));
  
  // If this is the current user, update their userMisuseData too
  const currentUserId = localStorage.getItem('userId');
  if (currentUserId === userId) {
    localStorage.setItem('userMisuseData', JSON.stringify(misuseData));
  }
}

// Helper functions
function getStatusTitle(status: string): string {
  const titles: { [key: string]: string } = {
    'submitted': 'Complaint Submitted',
    'under-review': 'Under Review',
    'in-progress': 'Work In Progress',
    'resolved': 'Resolved',
    'rejected': 'Rejected',
    'reopened': 'Reopened',
    'spam': 'Marked as Spam'
  };
  return titles[status] || status;
}

function getStatusDescription(status: string): string {
  const descriptions: { [key: string]: string } = {
    'submitted': 'Your complaint has been registered successfully',
    'under-review': 'Department is reviewing your complaint',
    'in-progress': 'Work has started on resolving the issue',
    'resolved': 'Your complaint has been resolved',
    'rejected': 'Your complaint has been rejected',
    'reopened': 'Complaint has been reopened for further action',
    'spam': 'This complaint has been flagged as spam'
  };
  return descriptions[status] || '';
}

function getStatusIcon(status: string): string {
  const icons: { [key: string]: string } = {
    'submitted': 'FileText',
    'under-review': 'Search',
    'in-progress': 'Wrench',
    'resolved': 'CheckCircle',
    'rejected': 'XCircle',
    'reopened': 'RotateCcw',
    'spam': 'AlertTriangle'
  };
  return icons[status] || 'FileText';
}

// Analytics functions
export function getComplaintsByDepartment(): { [department: string]: number } {
  const all = getAllComplaints();
  const byDept: { [key: string]: number } = {};
  
  all.forEach(c => {
    byDept[c.department] = (byDept[c.department] || 0) + 1;
  });
  
  return byDept;
}

export function getComplaintsByStatus(): { [status: string]: number } {
  const all = getAllComplaints();
  const byStatus: { [key: string]: number } = {};
  
  all.forEach(c => {
    byStatus[c.status] = (byStatus[c.status] || 0) + 1;
  });
  
  return byStatus;
}

export function getComplaintsByCategory(): { [category: string]: number } {
  const all = getAllComplaints();
  const byCat: { [key: string]: number } = {};
  
  all.forEach(c => {
    byCat[c.category] = (byCat[c.category] || 0) + 1;
  });
  
  return byCat;
}

export function getAverageResolutionTime(): number {
  const all = getAllComplaints();
  const resolved = all.filter(c => c.status === 'resolved' && c.resolvedAt);
  
  if (resolved.length === 0) return 0;
  
  const totalDays = resolved.reduce((sum, c) => {
    const submitted = new Date(c.submittedAt).getTime();
    const resolvedTime = new Date(c.resolvedAt!).getTime();
    const days = (resolvedTime - submitted) / (1000 * 60 * 60 * 24);
    return sum + days;
  }, 0);
  
  return totalDays / resolved.length;
}

export function getReopenRate(): number {
  const all = getAllComplaints();
  const resolved = all.filter(c => c.status === 'resolved' || c.status === 'reopened');
  const reopened = all.filter(c => c.status === 'reopened');
  
  if (resolved.length === 0) return 0;
  return (reopened.length / resolved.length) * 100;
}

export function getSLACompliance(): number {
  const all = getAllComplaints();
  const withSLA = all.filter(c => c.slaDeadline);
  const compliant = withSLA.filter(c => {
    if (c.status === 'resolved' && c.resolvedAt) {
      return new Date(c.resolvedAt) <= new Date(c.slaDeadline!);
    }
    return !c.isOverdue;
  });
  
  if (withSLA.length === 0) return 100;
  return (compliant.length / withSLA.length) * 100;
}

export function getOverdueComplaints(): Complaint[] {
  const all = getAllComplaints();
  return all.filter(c => c.isOverdue || 
    (c.slaDeadline && new Date(c.slaDeadline) < new Date() && c.status !== 'resolved')
  );
}

export function getAverageFeedbackRating(): number {
  const all = getAllComplaints();
  const withFeedback = all.filter(c => c.feedback);
  
  if (withFeedback.length === 0) return 0;
  
  const totalRating = withFeedback.reduce((sum, c) => sum + (c.feedback?.rating || 0), 0);
  return totalRating / withFeedback.length;
}