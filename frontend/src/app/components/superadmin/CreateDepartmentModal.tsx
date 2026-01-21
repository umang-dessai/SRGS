import { useState } from 'react';
import { X, Plus, Trash2, CheckCircle } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
}

interface CreateDepartmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateDepartmentModal({ isOpen, onClose, onSuccess }: CreateDepartmentModalProps) {
  const [step, setStep] = useState<'details' | 'categories' | 'success'>('details');
  const [departmentName, setDepartmentName] = useState('');
  const [departmentDescription, setDepartmentDescription] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDescription, setNewCategoryDescription] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = () => {
    setStep('details');
    setDepartmentName('');
    setDepartmentDescription('');
    setCategories([]);
    setNewCategoryName('');
    setNewCategoryDescription('');
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const validateDepartmentDetails = () => {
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

  const handleNextToCategories = () => {
    if (validateDepartmentDetails()) {
      setStep('categories');
    }
  };

  const handleAddCategory = () => {
    const newErrors: { [key: string]: string } = {};

    if (newCategoryName.trim().length < 2) {
      newErrors.categoryName = 'Category name must be at least 2 characters';
    }

    if (newCategoryDescription.trim().length < 5) {
      newErrors.categoryDescription = 'Description must be at least 5 characters';
    }

    // Check for duplicate category name
    if (categories.some(c => c.name.toLowerCase() === newCategoryName.trim().toLowerCase())) {
      newErrors.categoryName = 'Category name already exists';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const newCategory: Category = {
        id: `CAT${Date.now()}`,
        name: newCategoryName.trim(),
        description: newCategoryDescription.trim(),
        status: 'active'
      };

      setCategories([...categories, newCategory]);
      setNewCategoryName('');
      setNewCategoryDescription('');
    }
  };

  const handleRemoveCategory = (categoryId: string) => {
    setCategories(categories.filter(c => c.id !== categoryId));
  };

  const handleCreateDepartment = () => {
    if (categories.length === 0) {
      setErrors({ categories: 'Please add at least one category' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const departments = JSON.parse(localStorage.getItem('departments') || '[]');
      
      const newDepartment = {
        id: `DEPT${String(departments.length + 1).padStart(3, '0')}`,
        name: departmentName.trim(),
        description: departmentDescription.trim(),
        status: 'active',
        categories: categories,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      departments.push(newDepartment);
      localStorage.setItem('departments', JSON.stringify(departments));

      setIsSubmitting(false);
      setStep('success');

      setTimeout(() => {
        handleClose();
        onSuccess();
      }, 2000);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {step === 'success' ? (
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h2 className="text-2xl mb-2">Department Created!</h2>
            <p className="text-gray-600 mb-4">
              {departmentName} has been successfully created with {categories.length} categories.
            </p>
            <div className="inline-block">
              <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl">Create New Department</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {step === 'details' ? 'Step 1: Department Details' : 'Step 2: Add Categories'}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              {step === 'details' ? (
                <div className="space-y-5">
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
                      placeholder="e.g., Parks & Recreation"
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
                      placeholder="Describe the department's responsibilities and scope..."
                    />
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                  </div>

                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <p className="text-sm text-purple-800">
                      <strong>Note:</strong> After creating the department, you'll be able to add categories that citizens can select when filing complaints.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-1">Department: {departmentName}</h3>
                    <p className="text-sm text-blue-700">{departmentDescription}</p>
                  </div>

                  {/* Add Category Form */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <h4 className="font-medium mb-3">Add New Category</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Category Name *</label>
                        <input
                          type="text"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                            errors.categoryName ? 'border-red-500' : 'border-gray-200'
                          }`}
                          placeholder="e.g., Park Maintenance"
                        />
                        {errors.categoryName && <p className="text-red-500 text-xs mt-1">{errors.categoryName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Category Description *</label>
                        <textarea
                          value={newCategoryDescription}
                          onChange={(e) => setNewCategoryDescription(e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[80px] ${
                            errors.categoryDescription ? 'border-red-500' : 'border-gray-200'
                          }`}
                          placeholder="Describe the category..."
                        />
                        {errors.categoryDescription && <p className="text-red-500 text-xs mt-1">{errors.categoryDescription}</p>}
                      </div>
                      <button
                        onClick={handleAddCategory}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        <Plus size={18} />
                        Add Category
                      </button>
                    </div>
                  </div>

                  {/* Categories List */}
                  {categories.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-3">Categories ({categories.length})</h4>
                      <div className="space-y-2">
                        {categories.map(category => (
                          <div
                            key={category.id}
                            className="flex items-start gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg"
                          >
                            <div className="flex-1">
                              <h5 className="font-medium text-sm text-gray-900">{category.name}</h5>
                              <p className="text-xs text-gray-600 mt-1">{category.description}</p>
                            </div>
                            <button
                              onClick={() => handleRemoveCategory(category.id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {errors.categories && (
                    <p className="text-red-500 text-sm">{errors.categories}</p>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
              {step === 'details' ? (
                <>
                  <button
                    onClick={handleClose}
                    className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleNextToCategories}
                    className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Next: Add Categories
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setStep('details')}
                    disabled={isSubmitting}
                    className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCreateDepartment}
                    disabled={isSubmitting || categories.length === 0}
                    className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Creating...
                      </>
                    ) : (
                      <>Create Department</>
                    )}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
