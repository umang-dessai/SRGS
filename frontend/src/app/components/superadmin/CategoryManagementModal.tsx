import { useState, useEffect } from 'react';
import { X, Plus, Edit2, Power, PowerOff, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
}

interface Department {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  categories: Category[];
  createdAt: string;
  updatedAt: string;
}

interface CategoryManagementModalProps {
  isOpen: boolean;
  department: Department | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function CategoryManagementModal({ isOpen, department, onClose, onSuccess }: CategoryManagementModalProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDescription, setNewCategoryDescription] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (department) {
      setCategories([...department.categories]);
    }
  }, [department]);

  const handleClose = () => {
    setIsAddingNew(false);
    setEditingCategoryId(null);
    setNewCategoryName('');
    setNewCategoryDescription('');
    setErrors({});
    onClose();
  };

  const validateCategory = () => {
    const newErrors: { [key: string]: string } = {};

    if (newCategoryName.trim().length < 2) {
      newErrors.name = 'Category name must be at least 2 characters';
    }

    if (newCategoryDescription.trim().length < 5) {
      newErrors.description = 'Description must be at least 5 characters';
    }

    // Check for duplicate (excluding current editing category)
    const isDuplicate = categories.some(c => 
      c.name.toLowerCase() === newCategoryName.trim().toLowerCase() && 
      c.id !== editingCategoryId
    );

    if (isDuplicate) {
      newErrors.name = 'Category name already exists';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddCategory = () => {
    if (!validateCategory()) return;

    const newCategory: Category = {
      id: `CAT${Date.now()}`,
      name: newCategoryName.trim(),
      description: newCategoryDescription.trim(),
      status: 'active'
    };

    setCategories([...categories, newCategory]);
    setIsAddingNew(false);
    setNewCategoryName('');
    setNewCategoryDescription('');
    setErrors({});
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategoryId(category.id);
    setNewCategoryName(category.name);
    setNewCategoryDescription(category.description);
    setIsAddingNew(true);
  };

  const handleUpdateCategory = () => {
    if (!validateCategory()) return;

    setCategories(categories.map(c => {
      if (c.id === editingCategoryId) {
        return {
          ...c,
          name: newCategoryName.trim(),
          description: newCategoryDescription.trim()
        };
      }
      return c;
    }));

    setEditingCategoryId(null);
    setIsAddingNew(false);
    setNewCategoryName('');
    setNewCategoryDescription('');
    setErrors({});
  };

  const handleToggleCategoryStatus = (categoryId: string) => {
    setCategories(categories.map(c => {
      if (c.id === categoryId) {
        return { ...c, status: c.status === 'active' ? 'inactive' : 'active' };
      }
      return c;
    }));
  };

  const handleDeleteCategory = (categoryId: string) => {
    if (confirm('Are you sure you want to delete this category? This action cannot be undone.')) {
      setCategories(categories.filter(c => c.id !== categoryId));
    }
  };

  const handleSaveChanges = () => {
    if (!department) return;

    setIsSaving(true);

    setTimeout(() => {
      const departments = JSON.parse(localStorage.getItem('departments') || '[]');
      
      const updated = departments.map((dept: Department) => {
        if (dept.id === department.id) {
          return {
            ...dept,
            categories: categories,
            updatedAt: new Date().toISOString()
          };
        }
        return dept;
      });

      localStorage.setItem('departments', JSON.stringify(updated));
      setIsSaving(false);
      handleClose();
      onSuccess();
    }, 1000);
  };

  const cancelAddEdit = () => {
    setIsAddingNew(false);
    setEditingCategoryId(null);
    setNewCategoryName('');
    setNewCategoryDescription('');
    setErrors({});
  };

  if (!isOpen || !department) return null;

  const activeCount = categories.filter(c => c.status === 'active').length;
  const inactiveCount = categories.filter(c => c.status === 'inactive').length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl">Manage Categories</h2>
            <p className="text-sm text-gray-600 mt-1">{department.name}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Stats */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Total:</span>
              <span className="font-medium text-gray-900">{categories.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Active:</span>
              <span className="font-medium text-green-600">{activeCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Inactive:</span>
              <span className="font-medium text-red-600">{inactiveCount}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {/* Add/Edit Form */}
            {isAddingNew && (
              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
                <h4 className="font-medium mb-3">
                  {editingCategoryId ? 'Edit Category' : 'Add New Category'}
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Category Name *</label>
                    <input
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter category name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Description *</label>
                    <textarea
                      value={newCategoryDescription}
                      onChange={(e) => setNewCategoryDescription(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[80px] ${
                        errors.description ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Describe the category"
                    />
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={editingCategoryId ? handleUpdateCategory : handleAddCategory}
                      className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      {editingCategoryId ? 'Update Category' : 'Add Category'}
                    </button>
                    <button
                      onClick={cancelAddEdit}
                      className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Add Button */}
            {!isAddingNew && (
              <button
                onClick={() => setIsAddingNew(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 text-gray-600 rounded-xl hover:border-purple-400 hover:text-purple-600 transition-colors"
              >
                <Plus size={20} />
                Add New Category
              </button>
            )}

            {/* Categories List */}
            {categories.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <AlertCircle size={48} className="mx-auto mb-3 text-gray-300" />
                <p>No categories yet. Add your first category above.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {categories.map(category => (
                  <div
                    key={category.id}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      category.status === 'active'
                        ? 'border-gray-200 bg-white'
                        : 'border-gray-200 bg-gray-50 opacity-75'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-gray-900">{category.name}</h4>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            category.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {category.status === 'active' ? (
                              <span className="flex items-center gap-1">
                                <CheckCircle size={10} />
                                Active
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <AlertCircle size={10} />
                                Inactive
                              </span>
                            )}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{category.description}</p>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => handleEditCategory(category)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleToggleCategoryStatus(category.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            category.status === 'active'
                              ? 'text-red-600 hover:bg-red-50'
                              : 'text-green-600 hover:bg-green-50'
                          }`}
                          title={category.status === 'active' ? 'Deactivate' : 'Activate'}
                        >
                          {category.status === 'active' ? <PowerOff size={16} /> : <Power size={16} />}
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleClose}
            disabled={isSaving}
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveChanges}
            disabled={isSaving}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Saving...
              </>
            ) : (
              <>Save Changes</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
