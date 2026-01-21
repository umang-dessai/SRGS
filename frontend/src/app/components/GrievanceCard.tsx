import { Clock, CheckCircle, XCircle, AlertCircle, ChevronRight } from 'lucide-react';

export interface Grievance {
  id: string;
  title: string;
  category: string;
  status: 'pending' | 'in-progress' | 'resolved' | 'rejected';
  date: string;
  description: string;
}

interface GrievanceCardProps {
  grievance: Grievance;
  onClick: () => void;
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

export function GrievanceCard({ grievance, onClick }: GrievanceCardProps) {
  const config = statusConfig[grievance.status];
  const StatusIcon = config.icon;

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 active:scale-98 transition-transform cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs ${config.bg} ${config.color}`}>
              {grievance.category}
            </span>
          </div>
          <h3 className="mb-1">{grievance.title}</h3>
          <p className="text-gray-500 text-sm line-clamp-2 mb-2">{grievance.description}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>ID: {grievance.id}</span>
            <span>{grievance.date}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${config.bg}`}>
            <StatusIcon size={14} className={config.color} />
            <span className={`text-xs ${config.color}`}>{config.label}</span>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </div>
      </div>
    </div>
  );
}