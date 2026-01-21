// Comprehensive Test Data Initializer for Smart Grievance Redressal System

interface CitizenProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  address: string;
  ward: string;
  district: string;
  memberSince: string;
  accountStatus: 'active' | 'warned' | 'banned';
  misuseScore: number;
}

interface Complaint {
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
  timeline: any[];
  assignedTo?: string;
  resolvedAt?: string;
  feedback?: any;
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

export function initializeTestData() {
  console.log('Initializing test data...');
  // Clear existing data
  const keysToPreserve = ['isSuperAdminAuthenticated', 'superAdminEmail', 'superAdminName', 'isAdminAuthenticated', 'adminEmail', 'adminName', 'adminDepartment', 'adminDepartmentId', 'isAuthenticated', 'userEmail', 'userName', 'userId', 'userPhone'];
  
  // 1. CITIZEN PROFILES (Expanded)
  const citizenProfiles: CitizenProfile[] = [
    {
      id: 'CIT001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98234 56789',
      password: 'password123',
      address: '123 MG Road, Panjim',
      ward: 'Ward 5',
      district: 'North Goa',
      memberSince: '2024-01-15',
      accountStatus: 'active',
      misuseScore: 15
    },
    {
      id: 'CIT002',
      name: 'Priya Desai',
      email: 'priya.desai@email.com',
      phone: '+91 98765 43210',
      password: 'password123',
      address: '45 Church Street, Margao',
      ward: 'Ward 12',
      district: 'South Goa',
      memberSince: '2024-02-20',
      accountStatus: 'active',
      misuseScore: 5
    },
    {
      id: 'CIT003',
      name: 'Amit Sharma',
      email: 'amit.sharma@email.com',
      phone: '+91 99887 76655',
      password: 'password123',
      address: '78 Beach Road, Calangute',
      ward: 'Ward 8',
      district: 'North Goa',
      memberSince: '2023-11-10',
      accountStatus: 'warned',
      misuseScore: 55
    },
    {
      id: 'CIT004',
      name: 'Sunita Naik',
      email: 'sunita.naik@email.com',
      phone: '+91 97654 32109',
      password: 'password123',
      address: '234 Market Road, Vasco',
      ward: 'Ward 15',
      district: 'South Goa',
      memberSince: '2024-01-05',
      accountStatus: 'banned',
      misuseScore: 85
    },
    {
      id: 'CIT005',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      password: 'Password123!',
      address: '123 Main Street, Ward 5, District Central',
      ward: 'Ward 5',
      district: 'Central',
      memberSince: '2024-01-01',
      accountStatus: 'active',
      misuseScore: 0
    },
    {
      id: 'CIT006',
      name: 'Maria Fernandes',
      email: 'maria.fernandes@email.com',
      phone: '+91 98123 45678',
      password: 'password123',
      address: '56 Hill View, Mapusa',
      ward: 'Ward 3',
      district: 'North Goa',
      memberSince: '2024-03-12',
      accountStatus: 'active',
      misuseScore: 20
    },
    // Additional citizens for comprehensive testing
    {
      id: 'CIT007',
      name: 'Vikram Singh',
      email: 'vikram.singh@email.com',
      phone: '+91 98765 43211',
      password: 'password123',
      address: '89 Temple Road, Old Goa',
      ward: 'Ward 1',
      district: 'North Goa',
      memberSince: '2023-08-15',
      accountStatus: 'active',
      misuseScore: 10
    },
    {
      id: 'CIT008',
      name: 'Sneha Patel',
      email: 'sneha.patel@email.com',
      phone: '+91 99887 76656',
      password: 'password123',
      address: '12 River View, Assagao',
      ward: 'Ward 2',
      district: 'North Goa',
      memberSince: '2024-02-01',
      accountStatus: 'active',
      misuseScore: 0
    },
    {
      id: 'CIT009',
      name: 'Rohit Verma',
      email: 'rohit.verma@email.com',
      phone: '+91 97654 32110',
      password: 'password123',
      address: '45 Palm Beach, Candolim',
      ward: 'Ward 9',
      district: 'North Goa',
      memberSince: '2023-12-20',
      accountStatus: 'warned',
      misuseScore: 45
    },
    {
      id: 'CIT010',
      name: 'Anjali Gupta',
      email: 'anjali.gupta@email.com',
      phone: '+91 98123 45679',
      password: 'password123',
      address: '78 Lake View, Colva',
      ward: 'Ward 13',
      district: 'South Goa',
      memberSince: '2024-01-10',
      accountStatus: 'active',
      misuseScore: 8
    },
    {
      id: 'CIT011',
      name: 'David Johnson',
      email: 'david.johnson@email.com',
      phone: '+1 (555) 987-6543',
      password: 'Password123!',
      address: '321 Oak Street, Ward 7, District Central',
      ward: 'Ward 7',
      district: 'Central',
      memberSince: '2024-03-01',
      accountStatus: 'active',
      misuseScore: 0
    },
    {
      id: 'CIT012',
      name: 'Kavita Rao',
      email: 'kavita.rao@email.com',
      phone: '+91 98765 43212',
      password: 'password123',
      address: '56 Garden Colony, Ponda',
      ward: 'Ward 6',
      district: 'North Goa',
      memberSince: '2023-09-05',
      accountStatus: 'active',
      misuseScore: 12
    },
    {
      id: 'CIT013',
      name: 'Michael Brown',
      email: 'michael.brown@email.com',
      phone: '+1 (555) 456-7890',
      password: 'Password123!',
      address: '654 Pine Avenue, Ward 10, District Central',
      ward: 'Ward 10',
      district: 'Central',
      memberSince: '2024-02-15',
      accountStatus: 'warned',
      misuseScore: 38
    },
    {
      id: 'CIT014',
      name: 'Meera Iyer',
      email: 'meera.iyer@email.com',
      phone: '+91 99887 76657',
      password: 'password123',
      address: '23 Coconut Grove, Benaulim',
      ward: 'Ward 14',
      district: 'South Goa',
      memberSince: '2023-10-30',
      accountStatus: 'active',
      misuseScore: 6
    },
    {
      id: 'CIT015',
      name: 'Robert Wilson',
      email: 'robert.wilson@email.com',
      phone: '+1 (555) 321-0987',
      password: 'Password123!',
      address: '987 Elm Street, Ward 11, District Central',
      ward: 'Ward 11',
      district: 'Central',
      memberSince: '2024-01-20',
      accountStatus: 'banned',
      misuseScore: 92
    }
  ];

  // 2. DEPARTMENTS (ensure they exist)
  const departments = [
    {
      id: 'DEPT001',
      name: 'Public Works',
      description: 'Roads, infrastructure, and public facilities',
      status: 'active',
      categories: [
        { name: 'Roads', status: 'active' },
        { name: 'Drainage', status: 'active' },
        { name: 'Public Buildings', status: 'active' }
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: 'DEPT002',
      name: 'Water Supply',
      description: 'Water distribution and quality management',
      status: 'active',
      categories: [
        { name: 'Water Supply', status: 'active' },
        { name: 'Water Quality', status: 'active' },
        { name: 'Pipeline Issues', status: 'active' }
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: 'DEPT003',
      name: 'Electricity',
      description: 'Power supply and electrical infrastructure',
      status: 'active',
      categories: [
        { name: 'Power Outage', status: 'active' },
        { name: 'Street Lights', status: 'active' },
        { name: 'Meter Issues', status: 'active' }
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: 'DEPT004',
      name: 'Waste Management',
      description: 'Garbage collection and sanitation',
      status: 'active',
      categories: [
        { name: 'Garbage Collection', status: 'active' },
        { name: 'Sanitation', status: 'active' },
        { name: 'Recycling', status: 'active' }
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: 'DEPT005',
      name: 'Health Services',
      description: 'Public health and medical facilities',
      status: 'active',
      categories: [
        { name: 'Medical Emergency', status: 'active' },
        { name: 'Hospital', status: 'active' },
        { name: 'Ambulance', status: 'active' },
        { name: 'Other', status: 'active' }
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    }
  ];

  // 3. COMPLAINTS (Expanded - Real world scenarios)
  const complaints: Complaint[] = [
    // RESOLVED COMPLAINTS (Various categories and departments)
    {
      id: 'GRV2024001',
      userId: 'CIT001',
      userName: 'Rajesh Kumar',
      userEmail: 'rajesh.kumar@email.com',
      userPhone: '+91 98234 56789',
      title: 'Pothole on MG Road causing accidents',
      description: 'Large pothole near City Center Mall on MG Road. Multiple vehicles damaged. Urgent repair needed to prevent accidents.',
      category: 'Roads',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'high',
      status: 'resolved',
      location: {
        address: 'MG Road, near City Center Mall, Panjim',
        coordinates: { lat: 15.4909, lng: 73.8278 },
        ward: 'Ward 5',
        district: 'North Goa'
      },
      images: ['figma:asset/road-pothole.jpg'],
      submittedAt: '2024-01-15T09:30:00Z',
      updatedAt: '2024-01-22T16:45:00Z',
      resolvedAt: '2024-01-22T16:45:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL001',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-15T09:30:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL002',
          status: 'under-review',
          title: 'Under Review',
          description: 'Assigned to Public Works Department for verification',
          timestamp: '2024-01-16T10:15:00Z',
          adminName: 'Demo Admin',
          icon: 'Search'
        },
        {
          id: 'TL003',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Road repair team dispatched. Work started on site.',
          timestamp: '2024-01-18T08:00:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Repair crew assigned. Expected completion: 3 days',
          icon: 'Wrench'
        },
        {
          id: 'TL004',
          status: 'resolved',
          title: 'Resolved',
          description: 'Pothole repaired and road surface restored',
          timestamp: '2024-01-22T16:45:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Pothole filled with asphalt. Quality checked and approved.',
          icon: 'CheckCircle'
        }
      ],
      feedback: {
        rating: 5,
        comment: 'Excellent work! The road is now smooth and safe. Thank you for the quick resolution.',
        submittedAt: '2024-01-23T10:00:00Z'
      }
    },
    {
      id: 'GRV2024002',
      userId: 'CIT002',
      userName: 'Priya Desai',
      userEmail: 'priya.desai@email.com',
      userPhone: '+91 98765 43210',
      title: 'No water supply for 3 days',
      description: 'Water supply completely stopped in our area since last 3 days. Multiple families affected. Please resolve urgently.',
      category: 'Water Supply',
      department: 'Water Supply',
      departmentId: 'DEPT002',
      priority: 'urgent',
      status: 'resolved',
      location: {
        address: 'Church Street Area, Margao',
        coordinates: { lat: 15.2707, lng: 73.9554 },
        ward: 'Ward 12',
        district: 'South Goa'
      },
      images: ['figma:asset/water-issue.jpg'],
      submittedAt: '2024-01-10T07:20:00Z',
      updatedAt: '2024-01-12T18:30:00Z',
      resolvedAt: '2024-01-12T18:30:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL005',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-10T07:20:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL006',
          status: 'under-review',
          title: 'Under Review',
          description: 'Marked as urgent. Water Department notified.',
          timestamp: '2024-01-10T08:00:00Z',
          adminName: 'Demo Admin',
          icon: 'AlertTriangle'
        },
        {
          id: 'TL007',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Pipeline break identified. Repair work started.',
          timestamp: '2024-01-11T09:30:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Major pipeline break found near pump station. Emergency repair initiated.',
          icon: 'Wrench'
        },
        {
          id: 'TL008',
          status: 'resolved',
          title: 'Resolved',
          description: 'Pipeline repaired. Water supply restored.',
          timestamp: '2024-01-12T18:30:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Pipeline fixed. Water supply resumed. Please check and confirm.',
          icon: 'CheckCircle'
        }
      ],
      feedback: {
        rating: 4,
        comment: 'Water supply restored. Took longer than expected but glad it is fixed.',
        submittedAt: '2024-01-13T09:15:00Z'
      }
    },
    // Additional resolved complaints for all departments
    {
      id: 'GRV2024010',
      userId: 'CIT007',
      userName: 'Vikram Singh',
      userEmail: 'vikram.singh@email.com',
      userPhone: '+91 98765 43211',
      title: 'Power outage in residential area',
      description: 'Complete power outage in our neighborhood for the past 2 hours. Street lights also not working.',
      category: 'Power Outage',
      department: 'Electricity',
      departmentId: 'DEPT003',
      priority: 'high',
      status: 'resolved',
      location: {
        address: 'Temple Road, Old Goa',
        coordinates: { lat: 15.5039, lng: 73.9111 },
        ward: 'Ward 1',
        district: 'North Goa'
      },
      images: ['figma:asset/power-outage.jpg'],
      submittedAt: '2024-01-18T20:15:00Z',
      updatedAt: '2024-01-18T22:45:00Z',
      resolvedAt: '2024-01-18T22:45:00Z',
      assignedTo: 'electricity.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL026',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-18T20:15:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL027',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Electrical team dispatched to investigate',
          timestamp: '2024-01-18T20:45:00Z',
          adminName: 'Electricity Dept Admin',
          icon: 'Wrench'
        },
        {
          id: 'TL028',
          status: 'resolved',
          title: 'Resolved',
          description: 'Power restored after transformer repair',
          timestamp: '2024-01-18T22:45:00Z',
          adminName: 'Electricity Dept Admin',
          adminRemarks: 'Faulty transformer replaced. Power supply restored to all affected areas.',
          icon: 'CheckCircle'
        }
      ],
      feedback: {
        rating: 5,
        comment: 'Quick response and resolution. Power back in less than 3 hours.',
        submittedAt: '2024-01-19T08:00:00Z'
      }
    },
    {
      id: 'GRV2024011',
      userId: 'CIT008',
      userName: 'Sneha Patel',
      userEmail: 'sneha.patel@email.com',
      userPhone: '+91 99887 76656',
      title: 'Garbage accumulation near river',
      description: 'Large amount of garbage dumped near the river bank. Creating pollution and health hazards.',
      category: 'Garbage Collection',
      department: 'Waste Management',
      departmentId: 'DEPT004',
      priority: 'medium',
      status: 'resolved',
      location: {
        address: 'River View, Assagao',
        coordinates: { lat: 15.5847, lng: 73.7731 },
        ward: 'Ward 2',
        district: 'North Goa'
      },
      images: ['figma:asset/garbage-river.jpg', 'figma:asset/garbage-river2.jpg'],
      submittedAt: '2024-01-16T11:30:00Z',
      updatedAt: '2024-01-19T14:20:00Z',
      resolvedAt: '2024-01-19T14:20:00Z',
      assignedTo: 'waste.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL029',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-16T11:30:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL030',
          status: 'under-review',
          title: 'Under Review',
          description: 'Waste Management team assessing the situation',
          timestamp: '2024-01-17T09:00:00Z',
          adminName: 'Waste Management Admin',
          icon: 'Search'
        },
        {
          id: 'TL031',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Cleanup crew mobilized',
          timestamp: '2024-01-18T08:30:00Z',
          adminName: 'Waste Management Admin',
          adminRemarks: 'Illegal dumping site identified. Cleanup operation initiated.',
          icon: 'Truck'
        },
        {
          id: 'TL032',
          status: 'resolved',
          title: 'Resolved',
          description: 'Area cleaned and preventive measures taken',
          timestamp: '2024-01-19T14:20:00Z',
          adminName: 'Waste Management Admin',
          adminRemarks: 'Area thoroughly cleaned. Warning signs installed to prevent future dumping.',
          icon: 'CheckCircle'
        }
      ],
      feedback: {
        rating: 4,
        comment: 'Area is clean now. Hope the preventive measures work.',
        submittedAt: '2024-01-20T10:15:00Z'
      }
    },
    {
      id: 'GRV2024012',
      userId: 'CIT010',
      userName: 'Anjali Gupta',
      userEmail: 'anjali.gupta@email.com',
      userPhone: '+91 98123 45679',
      title: 'Medical emergency response delay',
      description: 'Called ambulance for heart attack patient but response took 45 minutes. Patient condition worsened.',
      category: 'Ambulance',
      department: 'Health Services',
      departmentId: 'DEPT005',
      priority: 'urgent',
      status: 'resolved',
      location: {
        address: 'Lake View, Colva',
        coordinates: { lat: 15.2667, lng: 73.9167 },
        ward: 'Ward 13',
        district: 'South Goa'
      },
      images: [],
      submittedAt: '2024-01-14T16:45:00Z',
      updatedAt: '2024-01-16T12:30:00Z',
      resolvedAt: '2024-01-16T12:30:00Z',
      assignedTo: 'health.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL033',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-14T16:45:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL034',
          status: 'under-review',
          title: 'Under Review',
          description: 'Health Department investigating response time',
          timestamp: '2024-01-15T10:00:00Z',
          adminName: 'Health Dept Admin',
          icon: 'Search'
        },
        {
          id: 'TL035',
          status: 'resolved',
          title: 'Resolved',
          description: 'Investigation completed and improvements implemented',
          timestamp: '2024-01-16T12:30:00Z',
          adminName: 'Health Dept Admin',
          adminRemarks: 'Response time issue identified. Additional ambulance allocated to the area. Training conducted for better coordination.',
          icon: 'CheckCircle'
        }
      ],
      feedback: {
        rating: 3,
        comment: 'Glad improvements are being made, but the incident was very stressful.',
        submittedAt: '2024-01-17T09:20:00Z'
      }
    },
    {
      id: 'GRV2024013',
      userId: 'CIT012',
      userName: 'Kavita Rao',
      userEmail: 'kavita.rao@email.com',
      userPhone: '+91 98765 43212',
      title: 'Water quality issues - contaminated supply',
      description: 'Water from taps has strange odor and taste. Suspect contamination. Children falling sick.',
      category: 'Water Quality',
      department: 'Water Supply',
      departmentId: 'DEPT002',
      priority: 'high',
      status: 'resolved',
      location: {
        address: 'Garden Colony, Ponda',
        coordinates: { lat: 15.4039, lng: 74.0151 },
        ward: 'Ward 6',
        district: 'North Goa'
      },
      images: ['figma:asset/water-contamination.jpg'],
      submittedAt: '2024-01-12T14:20:00Z',
      updatedAt: '2024-01-15T16:45:00Z',
      resolvedAt: '2024-01-15T16:45:00Z',
      assignedTo: 'water.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL036',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-12T14:20:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL037',
          status: 'under-review',
          title: 'Under Review',
          description: 'Water quality testing initiated',
          timestamp: '2024-01-13T09:15:00Z',
          adminName: 'Water Dept Admin',
          icon: 'Search'
        },
        {
          id: 'TL038',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Chlorination and filtration system maintenance',
          timestamp: '2024-01-14T11:00:00Z',
          adminName: 'Water Dept Admin',
          adminRemarks: 'Bacterial contamination detected. Emergency chlorination initiated.',
          icon: 'Wrench'
        },
        {
          id: 'TL039',
          status: 'resolved',
          title: 'Resolved',
          description: 'Water quality restored to safe levels',
          timestamp: '2024-01-15T16:45:00Z',
          adminName: 'Water Dept Admin',
          adminRemarks: 'Water treatment plant maintenance completed. Quality tests passed.',
          icon: 'CheckCircle'
        }
      ],
      feedback: {
        rating: 4,
        comment: 'Water quality improved. Thank you for the quick action.',
        submittedAt: '2024-01-16T10:30:00Z'
      }
    },

    // IN-PROGRESS COMPLAINTS (Various stages)
    {
      id: 'GRV2024003',
      userId: 'CIT001',
      userName: 'Rajesh Kumar',
      userEmail: 'rajesh.kumar@email.com',
      userPhone: '+91 98234 56789',
      title: 'Street light not working for 2 weeks',
      description: 'Street light pole #45 near Bus Stand not working. Area becomes very dark at night creating safety concerns.',
      category: 'Street Lights',
      department: 'Electricity',
      departmentId: 'DEPT003',
      priority: 'medium',
      status: 'in-progress',
      location: {
        address: 'Main Bus Stand, Panjim',
        coordinates: { lat: 15.4989, lng: 73.8245 },
        ward: 'Ward 5',
        district: 'North Goa'
      },
      images: ['figma:asset/street-light.jpg'],
      submittedAt: '2024-01-18T14:00:00Z',
      updatedAt: '2024-01-20T11:30:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL009',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-18T14:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL010',
          status: 'under-review',
          title: 'Under Review',
          description: 'Assigned to Electricity Department for inspection',
          timestamp: '2024-01-19T09:00:00Z',
          adminName: 'Demo Admin',
          icon: 'Search'
        },
        {
          id: 'TL011',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Electrician team inspecting the street light',
          timestamp: '2024-01-20T11:30:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Faulty bulb and wiring detected. Parts ordered. Replacement scheduled.',
          icon: 'Wrench'
        }
      ]
    },
    {
      id: 'GRV2024004',
      userId: 'CIT006',
      userName: 'Maria Fernandes',
      userEmail: 'maria.fernandes@email.com',
      userPhone: '+91 98123 45678',
      title: 'Garbage not collected for 5 days',
      description: 'Garbage collection has been skipped for the past 5 days in our locality. Waste piling up and creating hygiene issues.',
      category: 'Garbage Collection',
      department: 'Waste Management',
      departmentId: 'DEPT004',
      priority: 'high',
      status: 'in-progress',
      location: {
        address: 'Hill View Colony, Mapusa',
        coordinates: { lat: 15.5909, lng: 73.8081 },
        ward: 'Ward 3',
        district: 'North Goa'
      },
      images: ['figma:asset/garbage.jpg'],
      submittedAt: '2024-01-19T08:45:00Z',
      updatedAt: '2024-01-20T16:00:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL012',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-19T08:45:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL013',
          status: 'under-review',
          title: 'Under Review',
          description: 'Waste Management Department reviewing the issue',
          timestamp: '2024-01-19T10:30:00Z',
          adminName: 'Demo Admin',
          icon: 'Search'
        },
        {
          id: 'TL014',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Collection truck scheduled for tomorrow morning',
          timestamp: '2024-01-20T16:00:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Vehicle breakdown caused delay. Special collection scheduled for 21st Jan morning.',
          icon: 'Truck'
        }
      ]
    },
    // Additional in-progress complaints
    {
      id: 'GRV2024014',
      userId: 'CIT009',
      userName: 'Rohit Verma',
      userEmail: 'rohit.verma@email.com',
      userPhone: '+91 97654 32110',
      title: 'Broken drainage causing flooding',
      description: 'Main drainage pipe broken, causing water to flood the street during rains. Risk of waterborne diseases.',
      category: 'Drainage',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'high',
      status: 'in-progress',
      location: {
        address: 'Palm Beach, Candolim',
        coordinates: { lat: 15.5189, lng: 73.7625 },
        ward: 'Ward 9',
        district: 'North Goa'
      },
      images: ['figma:asset/broken-drainage.jpg', 'figma:asset/flooding.jpg'],
      submittedAt: '2024-01-20T13:15:00Z',
      updatedAt: '2024-01-21T10:45:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL040',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-20T13:15:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL041',
          status: 'under-review',
          title: 'Under Review',
          description: 'Public Works team assessing damage',
          timestamp: '2024-01-20T15:30:00Z',
          adminName: 'Demo Admin',
          icon: 'Search'
        },
        {
          id: 'TL042',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Excavation and pipe replacement in progress',
          timestamp: '2024-01-21T10:45:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Pipe section damaged by tree roots. Replacement underway. Expected completion: 2 days.',
          icon: 'Wrench'
        }
      ]
    },
    {
      id: 'GRV2024015',
      userId: 'CIT014',
      userName: 'Meera Iyer',
      userEmail: 'meera.iyer@email.com',
      userPhone: '+91 99887 76657',
      title: 'Hospital waste dumping in public area',
      description: 'Hospital waste being dumped illegally in the public park area. Serious health hazard.',
      category: 'Sanitation',
      department: 'Waste Management',
      departmentId: 'DEPT004',
      priority: 'urgent',
      status: 'in-progress',
      location: {
        address: 'Coconut Grove, Benaulim',
        coordinates: { lat: 15.2500, lng: 73.9167 },
        ward: 'Ward 14',
        district: 'South Goa'
      },
      images: ['figma:asset/hospital-waste.jpg'],
      submittedAt: '2024-01-21T06:30:00Z',
      updatedAt: '2024-01-21T09:15:00Z',
      assignedTo: 'waste.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL043',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-21T06:30:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL044',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Emergency cleanup operation initiated',
          timestamp: '2024-01-21T09:15:00Z',
          adminName: 'Waste Management Admin',
          adminRemarks: 'Hazardous waste dumping confirmed. Specialized cleanup team dispatched. Police notified.',
          icon: 'AlertTriangle'
        }
      ]
    },

    // UNDER REVIEW COMPLAINTS
    {
      id: 'GRV2024005',
      userId: 'CIT002',
      userName: 'Priya Desai',
      userEmail: 'priya.desai@email.com',
      userPhone: '+91 98765 43210',
      title: 'Drainage overflow during rain',
      description: 'Storm water drainage gets blocked and overflows during heavy rain. Water entering houses.',
      category: 'Drainage',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'high',
      status: 'under-review',
      location: {
        address: 'Church Street, Margao',
        coordinates: { lat: 15.2700, lng: 73.9560 },
        ward: 'Ward 12',
        district: 'South Goa'
      },
      images: ['figma:asset/drainage.jpg'],
      submittedAt: '2024-01-20T07:15:00Z',
      updatedAt: '2024-01-20T10:30:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL015',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-20T07:15:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL016',
          status: 'under-review',
          title: 'Under Review',
          description: 'Public Works team will inspect the drainage system',
          timestamp: '2024-01-20T10:30:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Site inspection scheduled for today afternoon.',
          icon: 'Search'
        }
      ]
    },
    // Additional under-review complaints
    {
      id: 'GRV2024016',
      userId: 'CIT011',
      userName: 'David Johnson',
      userEmail: 'david.johnson@email.com',
      userPhone: '+1 (555) 987-6543',
      title: 'Meter reading discrepancies',
      description: 'Electricity meter showing incorrect readings. Bill much higher than actual usage.',
      category: 'Meter Issues',
      department: 'Electricity',
      departmentId: 'DEPT003',
      priority: 'medium',
      status: 'under-review',
      location: {
        address: 'Oak Street, Ward 7, District Central',
        coordinates: { lat: 15.5000, lng: 73.8000 },
        ward: 'Ward 7',
        district: 'Central'
      },
      images: ['figma:asset/meter-issue.jpg'],
      submittedAt: '2024-01-21T11:00:00Z',
      updatedAt: '2024-01-21T14:30:00Z',
      assignedTo: 'electricity.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL045',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-21T11:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL046',
          status: 'under-review',
          title: 'Under Review',
          description: 'Meter inspection scheduled',
          timestamp: '2024-01-21T14:30:00Z',
          adminName: 'Electricity Dept Admin',
          adminRemarks: 'Meter technician will visit within 2 days to investigate reading accuracy.',
          icon: 'Search'
        }
      ]
    },

    // SUBMITTED (PENDING) COMPLAINTS
    {
      id: 'GRV2024006',
      userId: 'CIT006',
      userName: 'Maria Fernandes',
      userEmail: 'maria.fernandes@email.com',
      userPhone: '+91 98123 45678',
      title: 'Power outage every evening',
      description: 'Frequent power cuts every evening between 6 PM to 9 PM. Affecting daily life and work.',
      category: 'Power Outage',
      department: 'Electricity',
      departmentId: 'DEPT003',
      priority: 'medium',
      status: 'submitted',
      location: {
        address: 'Hill View, Mapusa',
        coordinates: { lat: 15.5920, lng: 73.8090 },
        ward: 'Ward 3',
        district: 'North Goa'
      },
      images: [],
      submittedAt: '2024-01-21T09:00:00Z',
      updatedAt: '2024-01-21T09:00:00Z',
      timeline: [
        {
          id: 'TL017',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-21T09:00:00Z',
          icon: 'FileText'
        }
      ]
    },
    // Additional submitted complaints
    {
      id: 'GRV2024017',
      userId: 'CIT013',
      userName: 'Michael Brown',
      userEmail: 'michael.brown@email.com',
      userPhone: '+1 (555) 456-7890',
      title: 'Recycling program not effective',
      description: 'Recycling bins are overflowing and not being emptied regularly. Program needs improvement.',
      category: 'Recycling',
      department: 'Waste Management',
      departmentId: 'DEPT004',
      priority: 'low',
      status: 'submitted',
      location: {
        address: 'Pine Avenue, Ward 10, District Central',
        coordinates: { lat: 15.5100, lng: 73.8100 },
        ward: 'Ward 10',
        district: 'Central'
      },
      images: ['figma:asset/recycling-overflow.jpg'],
      submittedAt: '2024-01-21T15:45:00Z',
      updatedAt: '2024-01-21T15:45:00Z',
      timeline: [
        {
          id: 'TL047',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-21T15:45:00Z',
          icon: 'FileText'
        }
      ]
    },

    // REJECTED COMPLAINTS (Various reasons)
    {
      id: 'GRV2024007',
      userId: 'CIT003',
      userName: 'Amit Sharma',
      userEmail: 'amit.sharma@email.com',
      userPhone: '+91 99887 76655',
      title: 'Neighbor playing loud music',
      description: 'My neighbor plays very loud music at night. Cannot sleep.',
      category: 'Noise Pollution',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'low',
      status: 'rejected',
      location: {
        address: 'Beach Road, Calangute',
        coordinates: { lat: 15.5439, lng: 73.7553 },
        ward: 'Ward 8',
        district: 'North Goa'
      },
      images: [],
      submittedAt: '2024-01-12T22:30:00Z',
      updatedAt: '2024-01-13T11:00:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL018',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-12T22:30:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL019',
          status: 'rejected',
          title: 'Rejected',
          description: 'This is not under our jurisdiction',
          timestamp: '2024-01-13T11:00:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'This is a civil dispute. Please contact local police station for noise complaints.',
          icon: 'XCircle'
        }
      ]
    },
    // Additional rejected complaints
    {
      id: 'GRV2024018',
      userId: 'CIT015',
      userName: 'Robert Wilson',
      userEmail: 'robert.wilson@email.com',
      userPhone: '+1 (555) 321-0987',
      title: 'Private property dispute',
      description: 'Neighbor encroached on my property line. Demanding immediate action.',
      category: 'Roads',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'high',
      status: 'rejected',
      location: {
        address: 'Elm Street, Ward 11, District Central',
        coordinates: { lat: 15.5200, lng: 73.8200 },
        ward: 'Ward 11',
        district: 'Central'
      },
      images: [],
      submittedAt: '2024-01-19T10:20:00Z',
      updatedAt: '2024-01-19T14:45:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL048',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-19T10:20:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL049',
          status: 'rejected',
          title: 'Rejected',
          description: 'Private property dispute - not under municipal jurisdiction',
          timestamp: '2024-01-19T14:45:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'This is a civil matter between private parties. Please approach civil court or local dispute resolution forum.',
          icon: 'XCircle'
        }
      ]
    },
    {
      id: 'GRV2024019',
      userId: 'CIT009',
      userName: 'Rohit Verma',
      userEmail: 'rohit.verma@email.com',
      userPhone: '+91 97654 32110',
      title: 'Request for new park facilities',
      description: 'Our neighborhood needs more recreational facilities. Can you build a new playground?',
      category: 'Public Buildings',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'low',
      status: 'rejected',
      location: {
        address: 'Palm Beach, Candolim',
        coordinates: { lat: 15.5189, lng: 73.7625 },
        ward: 'Ward 9',
        district: 'North Goa'
      },
      images: [],
      submittedAt: '2024-01-17T16:00:00Z',
      updatedAt: '2024-01-18T09:30:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL050',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-17T16:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL051',
          status: 'rejected',
          title: 'Rejected',
          description: 'Request for new construction - beyond current scope',
          timestamp: '2024-01-18T09:30:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'New construction requests require formal proposal through municipal planning department. This is not an emergency maintenance issue.',
          icon: 'XCircle'
        }
      ]
    },

    // SPAM COMPLAINTS (Various types)
    {
      id: 'GRV2024008',
      userId: 'CIT004',
      userName: 'Sunita Naik',
      userEmail: 'sunita.naik@email.com',
      userPhone: '+91 97654 32109',
      title: 'Test complaint spam',
      description: 'Testing the system with fake complaint.',
      category: 'Roads',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'low',
      status: 'spam',
      location: {
        address: 'Market Road, Vasco',
        coordinates: { lat: 15.3989, lng: 73.8151 },
        ward: 'Ward 15',
        district: 'South Goa'
      },
      images: [],
      submittedAt: '2024-01-14T15:20:00Z',
      updatedAt: '2024-01-14T16:45:00Z',
      assignedTo: 'admin@goa.gov.in',
      spamScore: 95,
      isSpam: true,
      timeline: [
        {
          id: 'TL020',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-14T15:20:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL021',
          status: 'spam',
          title: 'Marked as Spam',
          description: 'This complaint has been flagged as spam',
          timestamp: '2024-01-14T16:45:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Fake/test complaint. User warned.',
          icon: 'AlertTriangle'
        }
      ]
    },
    // Additional spam complaints
    {
      id: 'GRV2024020',
      userId: 'CIT015',
      userName: 'Robert Wilson',
      userEmail: 'robert.wilson@email.com',
      userPhone: '+1 (555) 321-0987',
      title: 'Hello world test',
      description: 'Just testing if the system works. Please ignore.',
      category: 'Water Supply',
      department: 'Water Supply',
      departmentId: 'DEPT002',
      priority: 'low',
      status: 'spam',
      location: {
        address: 'Test Location',
        coordinates: { lat: 0, lng: 0 },
        ward: 'Test Ward',
        district: 'Test District'
      },
      images: [],
      submittedAt: '2024-01-20T12:00:00Z',
      updatedAt: '2024-01-20T12:15:00Z',
      assignedTo: 'admin@goa.gov.in',
      spamScore: 98,
      isSpam: true,
      timeline: [
        {
          id: 'TL052',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-20T12:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL053',
          status: 'spam',
          title: 'Marked as Spam',
          description: 'Test complaint detected',
          timestamp: '2024-01-20T12:15:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Automated spam detection. User has history of test submissions.',
          icon: 'AlertTriangle'
        }
      ]
    },
    {
      id: 'GRV2024021',
      userId: 'CIT003',
      userName: 'Amit Sharma',
      userEmail: 'amit.sharma@email.com',
      userPhone: '+91 99887 76655',
      title: 'Abcd efgh ijkl mnop',
      description: 'Qwerty uiop asdf jkl zxcv bnm.',
      category: 'Roads',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'low',
      status: 'spam',
      location: {
        address: 'Random Location',
        coordinates: { lat: 15.5000, lng: 73.8000 },
        ward: 'Ward 5',
        district: 'North Goa'
      },
      images: [],
      submittedAt: '2024-01-21T08:30:00Z',
      updatedAt: '2024-01-21T08:45:00Z',
      assignedTo: 'admin@goa.gov.in',
      spamScore: 92,
      isSpam: true,
      timeline: [
        {
          id: 'TL054',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-21T08:30:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL055',
          status: 'spam',
          title: 'Marked as Spam',
          description: 'Nonsensical content detected',
          timestamp: '2024-01-21T08:45:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Random keyboard input detected. No valid complaint content.',
          icon: 'AlertTriangle'
        }
      ]
    },

    // REOPENED COMPLAINTS
    {
      id: 'GRV2024009',
      userId: 'CIT001',
      userName: 'Rajesh Kumar',
      userEmail: 'rajesh.kumar@email.com',
      userPhone: '+91 98234 56789',
      title: 'Water leakage from public tap',
      description: 'Continuous water leakage from public tap near temple. Wasting water daily.',
      category: 'Water Supply',
      department: 'Water Supply',
      departmentId: 'DEPT002',
      priority: 'medium',
      status: 'reopened',
      location: {
        address: 'Temple Road, Panjim',
        coordinates: { lat: 15.4950, lng: 73.8270 },
        ward: 'Ward 5',
        district: 'North Goa'
      },
      images: ['figma:asset/water-leak.jpg'],
      submittedAt: '2024-01-08T10:00:00Z',
      updatedAt: '2024-01-17T14:20:00Z',
      assignedTo: 'admin@goa.gov.in',
      timeline: [
        {
          id: 'TL022',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-08T10:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL023',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Plumber assigned to fix the tap',
          timestamp: '2024-01-09T09:00:00Z',
          adminName: 'Demo Admin',
          icon: 'Wrench'
        },
        {
          id: 'TL024',
          status: 'resolved',
          title: 'Resolved',
          description: 'Tap repaired and leakage stopped',
          timestamp: '2024-01-10T15:00:00Z',
          adminName: 'Demo Admin',
          icon: 'CheckCircle'
        },
        {
          id: 'TL025',
          status: 'reopened',
          title: 'Reopened',
          description: 'Issue not fully resolved - leakage started again',
          timestamp: '2024-01-17T14:20:00Z',
          adminRemarks: 'The tap started leaking again after 1 week. Need permanent fix.',
          icon: 'RotateCcw'
        }
      ]
    },
    // Additional reopened complaints
    {
      id: 'GRV2024022',
      userId: 'CIT007',
      userName: 'Vikram Singh',
      userEmail: 'vikram.singh@email.com',
      userPhone: '+91 98765 43211',
      title: 'Street light repair incomplete',
      description: 'Street light was repaired but stopped working again after 3 days.',
      category: 'Street Lights',
      department: 'Electricity',
      departmentId: 'DEPT003',
      priority: 'medium',
      status: 'reopened',
      location: {
        address: 'Temple Road, Old Goa',
        coordinates: { lat: 15.5039, lng: 73.9111 },
        ward: 'Ward 1',
        district: 'North Goa'
      },
      images: ['figma:asset/street-light-broken.jpg'],
      submittedAt: '2024-01-05T18:00:00Z',
      updatedAt: '2024-01-19T16:30:00Z',
      assignedTo: 'electricity.admin@goa.gov.in',
      timeline: [
        {
          id: 'TL056',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-05T18:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL057',
          status: 'resolved',
          title: 'Resolved',
          description: 'Street light repaired',
          timestamp: '2024-01-07T12:00:00Z',
          adminName: 'Electricity Dept Admin',
          icon: 'CheckCircle'
        },
        {
          id: 'TL058',
          status: 'reopened',
          title: 'Reopened',
          description: 'Issue recurred - light not working again',
          timestamp: '2024-01-19T16:30:00Z',
          adminRemarks: 'Light failed again after repair. Possible wiring issue in the pole.',
          icon: 'RotateCcw'
        }
      ]
    },

    // OVERDUE COMPLAINTS (Past SLA)
    {
      id: 'GRV2024023',
      userId: 'CIT012',
      userName: 'Kavita Rao',
      userEmail: 'kavita.rao@email.com',
      userPhone: '+91 98765 43212',
      title: 'Overflowing garbage bins for weeks',
      description: 'Garbage bins in our area have not been emptied for over 2 weeks. Piles of waste everywhere.',
      category: 'Garbage Collection',
      department: 'Waste Management',
      departmentId: 'DEPT004',
      priority: 'high',
      status: 'in-progress',
      location: {
        address: 'Garden Colony, Ponda',
        coordinates: { lat: 15.4039, lng: 74.0151 },
        ward: 'Ward 6',
        district: 'North Goa'
      },
      images: ['figma:asset/garbage-overflow.jpg', 'figma:asset/garbage-overflow2.jpg'],
      submittedAt: '2024-01-01T08:00:00Z', // Over 20 days ago - overdue
      updatedAt: '2024-01-10T14:00:00Z',
      assignedTo: 'waste.admin@goa.gov.in',
      slaDeadline: '2024-01-08T08:00:00Z', // Past deadline
      isOverdue: true,
      timeline: [
        {
          id: 'TL059',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-01T08:00:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL060',
          status: 'under-review',
          title: 'Under Review',
          description: 'Waste Management team investigating',
          timestamp: '2024-01-02T10:00:00Z',
          adminName: 'Waste Management Admin',
          icon: 'Search'
        },
        {
          id: 'TL061',
          status: 'in-progress',
          title: 'Work In Progress',
          description: 'Collection scheduled but delayed due to vehicle issues',
          timestamp: '2024-01-10T14:00:00Z',
          adminName: 'Waste Management Admin',
          adminRemarks: 'Multiple vehicle breakdowns. Escalated to higher management for additional resources.',
          icon: 'Wrench'
        }
      ]
    },
    {
      id: 'GRV2024024',
      userId: 'CIT008',
      userName: 'Sneha Patel',
      userEmail: 'sneha.patel@email.com',
      userPhone: '+91 99887 76656',
      title: 'Major road damage from construction',
      description: 'Construction work damaged the main road severely. Large craters and cracks everywhere.',
      category: 'Roads',
      department: 'Public Works',
      departmentId: 'DEPT001',
      priority: 'urgent',
      status: 'under-review',
      location: {
        address: 'River View, Assagao',
        coordinates: { lat: 15.5847, lng: 73.7731 },
        ward: 'Ward 2',
        district: 'North Goa'
      },
      images: ['figma:asset/road-damage.jpg', 'figma:asset/road-cracks.jpg'],
      submittedAt: '2024-01-05T09:30:00Z', // Over 16 days ago - overdue
      updatedAt: '2024-01-15T11:00:00Z',
      assignedTo: 'admin@goa.gov.in',
      slaDeadline: '2024-01-06T09:30:00Z', // Past deadline
      isOverdue: true,
      timeline: [
        {
          id: 'TL062',
          status: 'submitted',
          title: 'Complaint Submitted',
          description: 'Your complaint has been registered successfully',
          timestamp: '2024-01-05T09:30:00Z',
          icon: 'FileText'
        },
        {
          id: 'TL063',
          status: 'under-review',
          title: 'Under Review',
          description: 'Site inspection completed. Damage assessment in progress',
          timestamp: '2024-01-15T11:00:00Z',
          adminName: 'Demo Admin',
          adminRemarks: 'Severe damage confirmed. Repair plan being prepared. Contractor coordination delayed.',
          icon: 'Search'
        }
      ]
    }
  ];

  // 4. MISUSE DATA FOR USERS (Expanded)
  const misuseDataMap = {
    'CIT001': {
      misuseScore: 15,
      warnings: [
        {
          id: 'WARN001',
          reason: 'Submitted duplicate complaint',
          date: '2024-01-05T10:00:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT002': {
      misuseScore: 5,
      warnings: [],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT003': {
      misuseScore: 55,
      warnings: [
        {
          id: 'WARN002',
          reason: 'Complaint marked as spam',
          date: '2024-01-10T14:00:00Z',
          severity: 'high' as const
        },
        {
          id: 'WARN003',
          reason: 'Invalid location provided',
          date: '2024-01-12T09:00:00Z',
          severity: 'medium' as const
        },
        {
          id: 'WARN004',
          reason: 'Abusive language in complaint description',
          date: '2024-01-15T16:00:00Z',
          severity: 'high' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT004': {
      misuseScore: 85,
      warnings: [
        {
          id: 'WARN005',
          reason: 'Multiple spam complaints',
          date: '2024-01-08T11:00:00Z',
          severity: 'high' as const
        },
        {
          id: 'WARN006',
          reason: 'Fake/test complaints',
          date: '2024-01-14T16:45:00Z',
          severity: 'high' as const
        }
      ],
      banHistory: [
        {
          id: 'BAN001',
          reason: 'Multiple spam complaints submitted. Repeated policy violations.',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          duration: 7,
          status: 'active' as const
        }
      ],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT005': {
      misuseScore: 0,
      warnings: [],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT006': {
      misuseScore: 20,
      warnings: [
        {
          id: 'WARN007',
          reason: 'Complaint description lacked details',
          date: '2024-01-16T10:00:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    // Additional misuse data for new citizens
    'CIT007': {
      misuseScore: 10,
      warnings: [
        {
          id: 'WARN008',
          reason: 'Complaint submitted without proper evidence',
          date: '2024-01-03T14:00:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT008': {
      misuseScore: 0,
      warnings: [],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT009': {
      misuseScore: 45,
      warnings: [
        {
          id: 'WARN009',
          reason: 'Multiple complaints about same issue',
          date: '2024-01-08T11:30:00Z',
          severity: 'medium' as const
        },
        {
          id: 'WARN010',
          reason: 'Inappropriate complaint category selected',
          date: '2024-01-12T09:45:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT010': {
      misuseScore: 8,
      warnings: [
        {
          id: 'WARN011',
          reason: 'Complaint location coordinates inaccurate',
          date: '2024-01-14T16:20:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT011': {
      misuseScore: 0,
      warnings: [],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT012': {
      misuseScore: 12,
      warnings: [
        {
          id: 'WARN012',
          reason: 'Late night complaint submission',
          date: '2024-01-09T23:45:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT013': {
      misuseScore: 38,
      warnings: [
        {
          id: 'WARN013',
          reason: 'Complaint description too vague',
          date: '2024-01-11T13:15:00Z',
          severity: 'medium' as const
        },
        {
          id: 'WARN014',
          reason: 'Duplicate complaint within short time',
          date: '2024-01-18T10:30:00Z',
          severity: 'medium' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT014': {
      misuseScore: 6,
      warnings: [
        {
          id: 'WARN015',
          reason: 'Missing contact information verification',
          date: '2024-01-16T08:45:00Z',
          severity: 'low' as const
        }
      ],
      banHistory: [],
      appeals: [],
      lastCalculated: new Date().toISOString()
    },
    'CIT015': {
      misuseScore: 92,
      warnings: [
        {
          id: 'WARN016',
          reason: 'Excessive complaint frequency',
          date: '2024-01-05T12:00:00Z',
          severity: 'high' as const
        },
        {
          id: 'WARN017',
          reason: 'Multiple rejected complaints',
          date: '2024-01-10T15:30:00Z',
          severity: 'high' as const
        },
        {
          id: 'WARN018',
          reason: 'System abuse detected',
          date: '2024-01-15T09:20:00Z',
          severity: 'high' as const
        }
      ],
      banHistory: [
        {
          id: 'BAN002',
          reason: 'Repeated system abuse and policy violations. Multiple warnings ignored.',
          startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
          duration: 7,
          status: 'active' as const
        }
      ],
      appeals: [],
      lastCalculated: new Date().toISOString()
    }
  };

  // 5. SAMPLE APPEAL FOR BANNED USER (Expanded)
  const banAppeals = [
    {
      id: 'APPEAL001',
      banId: 'BAN001',
      userId: 'CIT004',
      userName: 'Sunita Naik',
      userEmail: 'sunita.naik@email.com',
      reason: 'I apologize for submitting test complaints. I was not aware that this would violate the policy. I promise to only submit genuine complaints going forward and will carefully read all guidelines before using the system. Please consider lifting my ban as I have legitimate issues to report.',
      banReason: 'Multiple spam complaints submitted. Repeated policy violations.',
      banStartDate: new Date().toISOString(),
      banEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      misuseScore: 85,
      status: 'pending' as const,
      submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      submittedBy: 'Sunita Naik'
    },
    // Additional ban appeals
    {
      id: 'APPEAL002',
      banId: 'BAN002',
      userId: 'CIT015',
      userName: 'Robert Wilson',
      userEmail: 'robert.wilson@email.com',
      reason: 'I understand my actions were inappropriate and violated the system guidelines. I was frustrated with service delays and let my emotions get the better of me. I have learned from this experience and will follow all rules strictly. I respectfully request that my ban be lifted so I can continue using the system properly.',
      banReason: 'Repeated system abuse and policy violations. Multiple warnings ignored.',
      banStartDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      banEndDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      misuseScore: 92,
      status: 'approved' as const,
      submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      submittedBy: 'Robert Wilson',
      reviewedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      reviewedBy: 'Super Administrator',
      reviewNotes: 'User shows genuine remorse and understanding of violations. Appeal approved with final warning. Account reinstated with probation period.'
    },
    {
      id: 'APPEAL003',
      banId: 'BAN003',
      userId: 'CIT013',
      userName: 'Michael Brown',
      userEmail: 'michael.brown@email.com',
      reason: 'I was having technical difficulties with my internet connection and accidentally submitted multiple similar complaints. I did not intend to spam the system. I have since resolved my connectivity issues and will ensure all future submissions are appropriate and well-considered.',
      banReason: 'Excessive complaint frequency and duplicate submissions.',
      banStartDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      banEndDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      misuseScore: 65,
      status: 'rejected' as const,
      submittedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      submittedBy: 'Michael Brown',
      reviewedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      reviewedBy: 'Super Administrator',
      reviewNotes: 'Appeal rejected. User has history of similar violations despite previous warnings. Technical issues do not excuse policy violations. Ban period extended by 3 days.'
    },
    {
      id: 'APPEAL004',
      banId: 'BAN004',
      userId: 'CIT009',
      userName: 'Rohit Verma',
      userEmail: 'rohit.verma@email.com',
      reason: 'I was unaware of the specific guidelines regarding complaint submissions. After reviewing the terms, I now understand what I did wrong. I assure you this was not intentional abuse but rather a misunderstanding of the rules. I value this platform and would like the opportunity to continue using it responsibly.',
      banReason: 'Multiple complaints about same issue and inappropriate submissions.',
      banStartDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      banEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      misuseScore: 45,
      status: 'pending' as const,
      submittedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      submittedBy: 'Rohit Verma'
    }
  ];

  // 6. NOTIFICATIONS FOR ALL ROLES (Expanded)
  const userNotifications = [
    {
      id: 'NOTIF001',
      complaintId: 'GRV2024001',
      title: 'Complaint Resolved',
      message: 'Your complaint "Pothole on MG Road" has been resolved',
      type: 'resolved',
      isRead: false,
      timestamp: '2024-01-22T16:45:00Z'
    },
    {
      id: 'NOTIF002',
      complaintId: 'GRV2024003',
      title: 'Status Update',
      message: 'Your complaint "Street light not working" is now in progress',
      type: 'status_update',
      isRead: false,
      timestamp: '2024-01-20T11:30:00Z'
    },
    {
      id: 'NOTIF003',
      complaintId: 'GRV2024001',
      title: 'Feedback Requested',
      message: 'Please provide feedback on resolved complaint GRV2024001',
      type: 'feedback_request',
      isRead: true,
      timestamp: '2024-01-22T17:00:00Z'
    },
    // Additional user notifications
    {
      id: 'NOTIF004',
      complaintId: 'GRV2024009',
      title: 'Complaint Reopened',
      message: 'Your complaint "Water leakage from public tap" has been reopened',
      type: 'reopened',
      isRead: false,
      timestamp: '2024-01-17T14:20:00Z'
    },
    {
      id: 'NOTIF005',
      complaintId: 'GRV2024007',
      title: 'Complaint Rejected',
      message: 'Your complaint "Neighbor playing loud music" has been rejected',
      type: 'rejected',
      isRead: true,
      timestamp: '2024-01-13T11:00:00Z'
    },
    {
      id: 'NOTIF006',
      complaintId: 'GRV2024008',
      title: 'Complaint Marked as Spam',
      message: 'Your complaint "Test complaint spam" has been marked as spam',
      type: 'spam',
      isRead: true,
      timestamp: '2024-01-14T16:45:00Z'
    },
    {
      id: 'NOTIF007',
      title: 'Account Warning',
      message: 'You have received a warning for submitting duplicate complaints',
      type: 'warning',
      isRead: false,
      timestamp: '2024-01-05T10:00:00Z'
    },
    {
      id: 'NOTIF008',
      title: 'Account Banned',
      message: 'Your account has been temporarily banned due to policy violations',
      type: 'ban',
      isRead: false,
      timestamp: new Date().toISOString()
    },
    {
      id: 'NOTIF009',
      complaintId: 'GRV2024010',
      title: 'Complaint Resolved',
      message: 'Your complaint "Power outage in residential area" has been resolved',
      type: 'resolved',
      isRead: true,
      timestamp: '2024-01-18T22:45:00Z'
    },
    {
      id: 'NOTIF010',
      complaintId: 'GRV2024011',
      title: 'Feedback Requested',
      message: 'Please provide feedback on resolved complaint GRV2024011',
      type: 'feedback_request',
      isRead: false,
      timestamp: '2024-01-19T14:20:00Z'
    }
  ];

  const adminNotifications = [
    {
      id: 'ANOTIF001',
      complaintId: 'GRV2024006',
      title: 'New Complaint Assigned',
      message: 'New complaint assigned: Power outage every evening',
      type: 'new_assignment',
      isRead: false,
      timestamp: '2024-01-21T09:00:00Z'
    },
    {
      id: 'ANOTIF002',
      complaintId: 'GRV2024005',
      title: 'High Priority Complaint',
      message: 'High priority complaint requires attention: Drainage overflow',
      type: 'high_priority',
      isRead: false,
      timestamp: '2024-01-20T07:15:00Z'
    },
    // Additional admin notifications
    {
      id: 'ANOTIF003',
      complaintId: 'GRV2024014',
      title: 'Urgent Complaint Assigned',
      message: 'Urgent complaint assigned: Broken drainage causing flooding',
      type: 'urgent_assignment',
      isRead: false,
      timestamp: '2024-01-20T13:15:00Z'
    },
    {
      id: 'ANOTIF004',
      complaintId: 'GRV2024015',
      title: 'Emergency Complaint',
      message: 'Emergency: Hospital waste dumping in public area',
      type: 'emergency',
      isRead: false,
      timestamp: '2024-01-21T06:30:00Z'
    },
    {
      id: 'ANOTIF005',
      title: 'SLA Breach Alert',
      message: 'Complaint GRV2024023 is overdue (SLA breached by 13 days)',
      type: 'sla_breach',
      isRead: false,
      timestamp: new Date().toISOString()
    },
    {
      id: 'ANOTIF006',
      complaintId: 'GRV2024009',
      title: 'Complaint Reopened',
      message: 'Complaint GRV2024009 has been reopened by citizen',
      type: 'reopened',
      isRead: true,
      timestamp: '2024-01-17T14:20:00Z'
    },
    {
      id: 'ANOTIF007',
      title: 'Department Performance',
      message: 'Your department resolution rate is 78% this month',
      type: 'performance',
      isRead: true,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  const superAdminNotifications = [
    {
      id: 'SANOTIF001',
      type: 'appeal_submitted',
      title: 'New Ban Appeal Submitted',
      message: 'Sunita Naik has submitted an appeal for review',
      appealId: 'APPEAL001',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      isRead: false
    },
    {
      id: 'SANOTIF002',
      type: 'system_alert',
      title: 'System Performance',
      message: 'Department Public Works has 85% resolution rate this month',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      isRead: true
    },
    // Additional super admin notifications
    {
      id: 'SANOTIF003',
      type: 'appeal_submitted',
      title: 'Ban Appeal Submitted',
      message: 'Robert Wilson has submitted an appeal for review',
      appealId: 'APPEAL002',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      isRead: true
    },
    {
      id: 'SANOTIF004',
      type: 'appeal_approved',
      title: 'Appeal Approved',
      message: 'Ban appeal for Robert Wilson has been approved',
      appealId: 'APPEAL002',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      isRead: true
    },
    {
      id: 'SANOTIF005',
      type: 'appeal_rejected',
      title: 'Appeal Rejected',
      message: 'Ban appeal for Michael Brown has been rejected',
      appealId: 'APPEAL003',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      isRead: true
    },
    {
      id: 'SANOTIF006',
      type: 'system_alert',
      title: 'High Priority Overdue',
      message: '12 complaints are currently overdue. Immediate attention required.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      isRead: false
    },
    {
      id: 'SANOTIF007',
      type: 'user_banned',
      title: 'User Banned',
      message: 'User Robert Wilson has been banned for policy violations',
      userId: 'CIT015',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      isRead: true
    },
    {
      id: 'SANOTIF008',
      type: 'monthly_report',
      title: 'Monthly Analytics Report',
      message: 'January 2024 analytics report is now available',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      isRead: false
    }
  ];

  // Add more reopen requests for testing (Expanded)
  const reopenRequests = [
    {
      id: 'REOPEN001',
      complaintId: 'GRV2024009',
      userId: 'CIT001',
      userName: 'Rajesh Kumar',
      userEmail: 'rajesh.kumar@email.com',
      reason: 'The issue has recurred. The tap is leaking again after only one week of the repair.',
      evidence: ['figma:asset/water-leak.jpg'],
      status: 'pending',
      submittedAt: '2024-01-17T14:20:00Z',
      originalComplaint: {
        id: 'GRV2024009',
        title: 'Water leakage from public tap',
        department: 'Water Supply',
        resolvedAt: '2024-01-10T15:00:00Z'
      }
    },
    // Additional reopen requests
    {
      id: 'REOPEN002',
      complaintId: 'GRV2024022',
      userId: 'CIT007',
      userName: 'Vikram Singh',
      userEmail: 'vikram.singh@email.com',
      reason: 'The street light repair was incomplete. The light is still flickering and not providing adequate illumination.',
      evidence: ['figma:asset/street-light-flicker.jpg'],
      status: 'approved',
      submittedAt: '2024-01-20T19:30:00Z',
      reviewedAt: '2024-01-21T10:15:00Z',
      reviewedBy: 'Electricity Dept Admin',
      reviewNotes: 'Evidence verified. Issue confirmed. Complaint reopened for complete repair.',
      originalComplaint: {
        id: 'GRV2024022',
        title: 'Street light repair incomplete',
        department: 'Electricity',
        resolvedAt: '2024-01-07T12:00:00Z'
      }
    },
    {
      id: 'REOPEN003',
      complaintId: 'GRV2024010',
      userId: 'CIT007',
      userName: 'Vikram Singh',
      userEmail: 'vikram.singh@email.com',
      reason: 'Power outage occurred again in the same area just 2 days after the repair. This suggests the fix was not permanent.',
      evidence: ['figma:asset/power-outage-recurrence.jpg'],
      status: 'rejected',
      submittedAt: '2024-01-21T08:45:00Z',
      reviewedAt: '2024-01-21T11:30:00Z',
      reviewedBy: 'Electricity Dept Admin',
      reviewNotes: 'New outage appears to be unrelated to previous repair. Different cause identified. Reopen request denied.',
      originalComplaint: {
        id: 'GRV2024010',
        title: 'Power outage in residential area',
        department: 'Electricity',
        resolvedAt: '2024-01-18T22:45:00Z'
      }
    },
    {
      id: 'REOPEN004',
      complaintId: 'GRV2024011',
      userId: 'CIT008',
      userName: 'Sneha Patel',
      userEmail: 'sneha.patel@email.com',
      reason: 'Garbage is starting to accumulate again near the cleaned area. The preventive measures were insufficient.',
      evidence: ['figma:asset/garbage-recurrence.jpg'],
      status: 'pending',
      submittedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      originalComplaint: {
        id: 'GRV2024011',
        title: 'Garbage accumulation near river',
        department: 'Waste Management',
        resolvedAt: '2024-01-19T14:20:00Z'
      }
    }
  ];

  // Add SLA settings for testing
  const slaSettings = {
    defaultSLADays: 7,
    urgentSLADays: 1,
    highPrioritySLADays: 3,
    mediumPrioritySLADays: 7,
    lowPrioritySLADays: 14,
    autoEscalationEnabled: true,
    escalationThresholdDays: 2,
    slaBreachNotifications: true
  };

  // Add analytics data for dashboard
  const analyticsData = {
    monthlyStats: {
      '2024-01': {
        totalComplaints: 24,
        resolvedComplaints: 13,
        pendingComplaints: 8,
        rejectedComplaints: 3,
        resolutionRate: 54.2,
        averageResolutionTime: 6.8
      },
      '2023-12': {
        totalComplaints: 31,
        resolvedComplaints: 28,
        pendingComplaints: 2,
        rejectedComplaints: 1,
        resolutionRate: 90.3,
        averageResolutionTime: 4.2
      }
    },
    departmentPerformance: {
      'DEPT001': { // Public Works
        totalComplaints: 8,
        resolved: 6,
        pending: 2,
        resolutionRate: 75.0,
        averageResolutionTime: 5.5
      },
      'DEPT002': { // Water Supply
        totalComplaints: 6,
        resolved: 4,
        pending: 1,
        resolutionRate: 66.7,
        averageResolutionTime: 7.2
      },
      'DEPT003': { // Electricity
        totalComplaints: 5,
        resolved: 3,
        pending: 2,
        resolutionRate: 60.0,
        averageResolutionTime: 8.1
      },
      'DEPT004': { // Waste Management
        totalComplaints: 4,
        resolved: 3,
        pending: 1,
        resolutionRate: 75.0,
        averageResolutionTime: 4.8
      },
      'DEPT005': { // Health Services
        totalComplaints: 1,
        resolved: 1,
        pending: 0,
        resolutionRate: 100.0,
        averageResolutionTime: 2.5
      }
    },
    complaintCategories: {
      'Roads': 6,
      'Water Supply': 5,
      'Power Outage': 4,
      'Street Lights': 3,
      'Garbage Collection': 3,
      'Drainage': 2,
      'Water Quality': 1
    },
    userEngagement: {
      totalUsers: 15,
      activeUsers: 12,
      newUsersThisMonth: 8,
      bannedUsers: 2,
      averageComplaintsPerUser: 1.6
    }
  };

  // Add system settings
  const systemSettings = {
    maintenanceMode: false,
    allowNewRegistrations: true,
    maxComplaintsPerDay: 5,
    maxImagesPerComplaint: 5,
    requireLocationForComplaints: true,
    autoSpamDetection: true,
    emailNotifications: true,
    smsNotifications: false,
    feedbackRequired: true,
    reopenAllowed: true,
    maxReopenRequests: 2,
    banAppealAllowed: true,
    lastUpdated: new Date().toISOString(),
    updatedBy: 'Super Administrator'
  };

  // SAVE ALL DATA TO LOCALSTORAGE
  localStorage.setItem('citizenProfiles', JSON.stringify(citizenProfiles));
  localStorage.setItem('departments', JSON.stringify(departments));
  localStorage.setItem('allComplaints', JSON.stringify(complaints));
  localStorage.setItem('userNotifications', JSON.stringify(userNotifications));
  localStorage.setItem('adminNotifications', JSON.stringify(adminNotifications));
  localStorage.setItem('superAdminNotifications', JSON.stringify(superAdminNotifications));
  localStorage.setItem('banAppeals', JSON.stringify(banAppeals));
  localStorage.setItem('reopenRequests', JSON.stringify(reopenRequests));
  localStorage.setItem('slaSettings', JSON.stringify(slaSettings));
  localStorage.setItem('analyticsData', JSON.stringify(analyticsData));
  localStorage.setItem('systemSettings', JSON.stringify(systemSettings));

  // Save misuse data for each user
  Object.entries(misuseDataMap).forEach(([userId, data]) => {
    localStorage.setItem(`misuseData_${userId}`, JSON.stringify(data));
  });

  // If current user is logged in, set their specific data
  const currentUserId = localStorage.getItem('userId');
  if (currentUserId && misuseDataMap[currentUserId as keyof typeof misuseDataMap]) {
    localStorage.setItem('userMisuseData', JSON.stringify(misuseDataMap[currentUserId as keyof typeof misuseDataMap]));
  }

  // Initialize admin users if not exists
  const existingAdminUsers = localStorage.getItem('adminUsers');
  if (!existingAdminUsers || JSON.parse(existingAdminUsers).length === 0) {
    const adminUsers = [
      {
        id: 'ADMIN001',
        name: 'Super Administrator',
        email: 'superadmin@goa.gov.in',
        password: 'super123',
        role: 'super_admin',
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: 'System'
      },
      {
        id: 'ADMIN002',
        name: 'Demo Admin',
        email: 'admin@goa.gov.in',
        password: 'admin123',
        role: 'department_admin',
        departmentId: 'DEPT001',
        departmentName: 'Public Works',
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: 'System'
      },
      {
        id: 'ADMIN003',
        name: 'Water Dept Admin',
        email: 'water.admin@goa.gov.in',
        password: 'admin123',
        role: 'department_admin',
        departmentId: 'DEPT002',
        departmentName: 'Water Supply',
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: 'System'
      },
      {
        id: 'ADMIN004',
        name: 'Electricity Dept Admin',
        email: 'electricity.admin@goa.gov.in',
        password: 'admin123',
        role: 'department_admin',
        departmentId: 'DEPT003',
        departmentName: 'Electricity',
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: 'System'
      },
      {
        id: 'ADMIN005',
        name: 'Waste Management Admin',
        email: 'waste.admin@goa.gov.in',
        password: 'admin123',
        role: 'department_admin',
        departmentId: 'DEPT004',
        departmentName: 'Waste Management',
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: 'System'
      },
      {
        id: 'ADMIN006',
        name: 'Health Dept Admin',
        email: 'health.admin@goa.gov.in',
        password: 'admin123',
        role: 'department_admin',
        departmentId: 'DEPT005',
        departmentName: 'Health Services',
        status: 'active',
        createdAt: new Date().toISOString(),
        createdBy: 'System'
      }
    ];
    localStorage.setItem('adminUsers', JSON.stringify(adminUsers));
  }

  // All data declarations moved to before localStorage calls
  localStorage.setItem('reopenRequests', JSON.stringify(reopenRequests));
  localStorage.setItem('slaSettings', JSON.stringify(slaSettings));

  console.log('✅ Test data initialized successfully!');
  console.log('📊 Citizens:', citizenProfiles.length);
  console.log('🏢 Departments:', departments.length);
  console.log('📝 Complaints:', complaints.length);
  console.log('👥 Admin Users:', 6);
  console.log('🔔 Notifications created for all roles');
  console.log('⚖️ Appeals:', banAppeals.length);
  console.log('🔄 Reopen Requests:', reopenRequests.length);
  console.log('📈 Analytics data loaded');
  console.log('⚙️ System settings configured');
  
  return {
    citizenProfiles,
    departments,
    complaints,
    misuseDataMap,
    banAppeals,
    notifications: {
      user: userNotifications,
      admin: adminNotifications,
      superAdmin: superAdminNotifications
    },
    reopenRequests,
    analyticsData,
    systemSettings
  };
}

// Helper function to check if data is already initialized
export function isTestDataInitialized(): boolean {
  return localStorage.getItem('allComplaints') !== null;
}

// Helper function to reset all test data
export function resetTestData() {
  const keysToRemove = [
    'citizenProfiles',
    'departments',
    'allComplaints',
    'userNotifications',
    'adminNotifications',
    'superAdminNotifications',
    'banAppeals'
  ];
  
  keysToRemove.forEach(key => localStorage.removeItem(key));
  
  // Remove all misuse data
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('misuseData_')) {
      localStorage.removeItem(key);
    }
  });
  
  console.log('🗑️ Test data cleared');
}