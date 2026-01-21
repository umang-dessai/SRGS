import { X, Clock, CheckCircle, XCircle, AlertCircle, MapPin, Calendar, User } from 'lucide-react';
import { Grievance } from './GrievanceCard';

interface GrievanceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  grievance: Grievance | null;
}

const statusConfig = {
  pending: {
    icon: Clock,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    label: 'Pending'
  },
  'in-progress': {
    icon: AlertCircle,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    label: 'In Progress'
  },
  resolved: {
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-50',
    label: 'Resolved'
  },
  rejected: {
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    label: 'Rejected'
  }
};

export function GrievanceDetailModal({ isOpen, onClose, grievance }: GrievanceDetailModalProps) {
  if (!isOpen || !grievance) return null;

  const config = statusConfig[grievance.status];
  const StatusIcon = config.icon;

  const timeline = [
    { date: grievance.date, status: 'Submitted', description: 'Your grievance has been submitted successfully' },
    { date: '15 Dec 2024', status: 'Under Review', description: 'Assigned to department head for review' },
    ...(grievance.status === 'in-progress' ? [{ date: '16 Dec 2024', status: 'In Progress', description: 'Field officer assigned for inspection' }] : []),
    ...(grievance.status === 'resolved' ? [
      { date: '16 Dec 2024', status: 'In Progress', description: 'Field officer assigned for inspection' },
      { date: '17 Dec 2024', status: 'Resolved', description: 'Issue has been resolved successfully' }
    ] : [])
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between rounded-t-3xl">
          <h2>Grievance Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-4 space-y-6">
          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${config.bg}`}>
              <StatusIcon size={20} className={config.color} />
              <span className={config.color}>{config.label}</span>
            </div>
            <span className="text-sm text-gray-500">ID: {grievance.id}</span>
          </div>

          {/* Title and Category */}
          <div>
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm mb-2">
              {grievance.category}
            </span>
            <h3 className="mb-2">{grievance.title}</h3>
            <p className="text-gray-600">{grievance.description}</p>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 text-gray-500 mb-1">
                <Calendar size={16} />
                <span className="text-sm">Submitted</span>
              </div>
              <p className="text-sm">{grievance.date}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 text-gray-500 mb-1">
                <User size={16} />
                <span className="text-sm">Officer</span>
              </div>
              <p className="text-sm">John Doe</p>
            </div>
          </div>

          {/* Location */}
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2 text-gray-500 mb-1">
              <MapPin size={16} />
              <span className="text-sm">Location</span>
            </div>
            <p className="text-sm">123 Main Street, Ward 5, District Central</p>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="mb-4">Timeline</h3>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${index === timeline.length - 1 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                    {index < timeline.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-1"></div>}
                  </div>
                  <div className="flex-1 pb-6">
                    <p className="text-sm">{item.status}</p>
                    <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Download Report
          </button>
        </div>
      </div>
    </div>
  );
}