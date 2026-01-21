import { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  categories: any[];
  createdAt: string;
  updatedAt: string;
}

interface UpdateDepartmentModalProps {
  isOpen: boolean;
  department: Department | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function UpdateDepartmentModal({ isOpen, department, onClose, onSuccess }: UpdateDepartmentModalProps) {
  const [departmentName, setDepartmentName] = useState('');
  const [departmentDescription, setDepartmentDescription] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (department) {
      setDepartmentName(department.name);
      setDepartmentDescription(department.description);
    }
  }, [department]);

  const resetForm = () => {
    setDepartmentName('');
    setDepartmentDescription('');
    setErrors({});
    setShowSuccess(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (departmentName.trim().length < 3) {
      newErrors.name = 'Department name must be at least 3 characters';
    }

    if (departmentDescription.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = () => {
    if (!validateForm() || !department) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const departments = JSON.parse(localStorage.getItem('departments') || '[]');
      
      const updated = departments.map((dept: Department) => {
        if (dept.id === department.id) {
          return {
            ...dept,
            name: departmentName.trim(),
            description: departmentDescription.trim(),
            updatedAt: new Date().toISOString()
          };
        }
        return dept;
      });

      localStorage.setItem('departments', JSON.stringify(updated));
      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => {
        handleClose();
        onSuccess();
      }, 1500);
    }, 1000);
  };

  if (!isOpen || !department) return null;

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl mb-2">Department Updated!</h2>
          <p className="text-gray-600">
            Changes have been saved successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl">Update Department</h2>
            <p className="text-sm text-gray-600 mt-1">ID: {department.id}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Department Name *
            </label>
            <input
              type="text"
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.name ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Enter department name"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={departmentDescription}
              onChange={(e) => setDepartmentDescription(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[120px] ${
                errors.description ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Describe the department's responsibilities"
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> To manage categories, use the "Manage Categories" button from the department list.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            disabled={isSubmitting}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Updating...
              </>
            ) : (
              <>Update Department</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
