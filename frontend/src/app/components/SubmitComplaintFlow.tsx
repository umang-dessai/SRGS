import { useState, useEffect } from 'react';
import { MapPin, AlertCircle, CheckCircle2, Camera, Image as ImageIcon, X, Upload, Navigation } from 'lucide-react';
import { createComplaint } from '@/utils/mockDataManager';

interface SubmitComplaintFlowProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (complaintId: string) => void;
}

interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
}

interface ComplaintData {
  department: string;
  category: string;
  customCategory?: string;
  description: string;
  photos: string[];
  location: LocationData;
  markedLocation: LocationData;
  landmark?: string;
}

const spamKeywords = ['test', 'spam', 'fake', 'dummy', 'asdf', 'qwerty'];

export function SubmitComplaintFlow({ isOpen, onClose, onSubmit }: SubmitComplaintFlowProps) {
  const [step, setStep] = useState<'permission' | 'verifying' | 'location-error' | 'form' | 'photos' | 'map' | 'processing' | 'success'>('permission');
  const [userLocation, setUserLocation] = useState<LocationData | null>(null);
  const [formData, setFormData] = useState<Partial<ComplaintData>>({
    photos: [],
    description: '',
    landmark: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [complaintId, setComplaintId] = useState('');
  const [spamScore, setSpamScore] = useState(0);
  const [complaintStatus, setComplaintStatus] = useState<'valid' | 'review' | 'flagged'>('valid');
  const [departments, setDepartments] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      // Reset all state when modal is closed
      setStep('permission');
      setUserLocation(null);
      setFormData({
        photos: [],
        description: '',
        landmark: ''
      });
      setErrors({});
      setComplaintId('');
      setSpamScore(0);
      setComplaintStatus('valid');
    }
  }, [isOpen]);

  // Load departments from localStorage
  useEffect(() => {
    const storedDepartments = JSON.parse(localStorage.getItem('departments') || '[]');
    console.log('SubmitComplaintFlow - loaded departments:', storedDepartments);
    const activeDepartments = storedDepartments.filter((d: any) => d.status === 'active');
    console.log('SubmitComplaintFlow - active departments:', activeDepartments);
    if (activeDepartments.length === 0) {
      // Fallback for demo
      setDepartments([
        {
          name: 'General',
          categories: [{ name: 'Other', status: 'active' }]
        }
      ]);
    } else {
      setDepartments(activeDepartments);
    }
  }, []);

  // Update categories when department changes
  useEffect(() => {
    if (formData.department) {
      const selectedDept = departments.find(d => d.name === formData.department);
      if (selectedDept) {
        const activeCategories = selectedDept.categories.filter((c: any) => c.status === 'active');
        setCategories(activeCategories);
      } else {
        setCategories([]);
      }
    }
  }, [formData.department, departments]);

  // Simulate GPS permission request
  const requestLocationPermission = () => {
    setStep('verifying');
    
    setTimeout(() => {
      // Simulate GPS location capture
      // For demo: Always set location in Goa
      const isInGoa = true; // Always true for demo
      
      if (isInGoa) {
        const location = {
          latitude: 15.2993 + (Math.random() - 0.5) * 0.5,
          longitude: 74.1240 + (Math.random() - 0.5) * 0.5,
          address: 'Panaji, Goa, India'
        };
        setUserLocation(location);
        setFormData(prev => ({ 
          ...prev, 
          location,
          markedLocation: location 
        }));
        setStep('form');
      } else {
        setStep('location-error');
      }
    }, 2000);
  };

  // Check if location is in Goa (simplified check)
  const isLocationInGoa = (lat: number, lon: number) => {
    // Goa boundaries (approximate)
    // Latitude: 14.8° N to 15.8° N
    // Longitude: 73.7° E to 74.4° E
    return lat >= 14.8 && lat <= 15.8 && lon >= 73.7 && lon <= 74.4;
  };

  // Calculate spam score
  const calculateSpamScore = (data: Partial<ComplaintData>): number => {
    let score = 0;

    // Check description for spam keywords
    const descriptionLower = data.description?.toLowerCase() || '';
    spamKeywords.forEach(keyword => {
      if (descriptionLower.includes(keyword)) score += 20;
    });

    // Check if description is too short
    if ((data.description?.length || 0) < 20) score += 15;

    // Check if no photos
    if ((data.photos?.length || 0) === 0) score += 10;

    // Simulate duplicate detection (random for demo)
    const hasDuplicate = Math.random() > 0.85;
    if (hasDuplicate) score += 30;

    // Check if custom category is suspicious
    if (data.category === 'Other' && !data.customCategory) score += 10;

    return Math.min(score, 100);
  };

  // Handle form submission
  const handleSubmit = () => {
    console.log('SubmitComplaintFlow - handleSubmit called');
    console.log('SubmitComplaintFlow - formData:', formData);
    // Validate form
    const newErrors: { [key: string]: string } = {};

    if (!formData.department) newErrors.department = 'Please select a department';
    if (!formData.category) newErrors.category = 'Please select a category';
    if (formData.category === 'Other' && !formData.customCategory) {
      newErrors.customCategory = 'Please enter category title';
    }
    if (!formData.description || formData.description.length < 5) {
      newErrors.description = 'Description must be at least 5 characters';
    }

    console.log('SubmitComplaintFlow - validation errors:', newErrors);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStep('processing');

    // Calculate spam score
    const score = calculateSpamScore(formData);
    setSpamScore(score);

    // Determine status
    let status: 'valid' | 'review' | 'flagged' = 'valid';
    if (score > 60) status = 'flagged';
    else if (score > 30) status = 'review';
    setComplaintStatus(status);

    // Simulate database insertion
    setTimeout(() => {
      // Find department ID
      const selectedDept = departments.find(d => d.name === formData.department);
      console.log('SubmitComplaintFlow - selected department:', formData.department);
      console.log('SubmitComplaintFlow - found department object:', selectedDept);
      const departmentId = selectedDept?.id || 'DEPT001';
      console.log('SubmitComplaintFlow - using departmentId:', departmentId);

      // Determine priority based on keywords
      let priority: 'low' | 'medium' | 'high' | 'urgent' = 'medium';
      const descLower = formData.description?.toLowerCase() || '';
      if (descLower.includes('urgent') || descLower.includes('emergency')) priority = 'urgent';
      else if (descLower.includes('important') || descLower.includes('critical')) priority = 'high';
      else if (descLower.includes('minor')) priority = 'low';

      // Create complaint using centralized manager
      console.log('SubmitComplaintFlow - about to call createComplaint with data:', {
        title: `${formData.category === 'Other' ? formData.customCategory : formData.category} - ${formData.department}`,
        description: formData.description!,
        category: formData.category === 'Other' ? formData.customCategory! : formData.category!,
        department: formData.department!,
        departmentId,
        location: {
          address: formData.markedLocation?.address || formData.location?.address || 'Goa, India',
          coordinates: {
            lat: formData.markedLocation?.latitude || formData.location!.latitude,
            lng: formData.markedLocation?.longitude || formData.location!.longitude
          },
          ward: 'Ward 5',
          district: 'North Goa'
        },
        images: formData.photos || [],
        priority
      });
      const newComplaint = createComplaint({
        title: `${formData.category === 'Other' ? formData.customCategory : formData.category} - ${formData.department}`,
        description: formData.description!,
        category: formData.category === 'Other' ? formData.customCategory! : formData.category!,
        department: formData.department!,
        departmentId,
        location: {
          address: formData.markedLocation?.address || formData.location?.address || 'Goa, India',
          coordinates: {
            lat: formData.markedLocation?.latitude || formData.location!.latitude,
            lng: formData.markedLocation?.longitude || formData.location!.longitude
          },
          ward: 'Ward 5',
          district: 'North Goa'
        },
        images: formData.photos || [],
        priority
      });

      setComplaintId(newComplaint.id);
      setStep('success');
    }, 2000);
  };

  const renderStep = () => {
    switch (step) {
      case 'permission':
        return <LocationPermissionStep onAllow={requestLocationPermission} onDeny={onClose} />;
      
      case 'verifying':
        return <VerifyingLocationStep />;
      
      case 'location-error':
        return <LocationErrorStep onRetry={requestLocationPermission} onClose={onClose} />;
      
      case 'form':
        return (
          <ComplaintFormStep
            formData={formData}
            setFormData={setFormData}
            errors={errors}
            departments={departments.map(d => d.name)}
            categoryByDepartment={categories.map(c => c.name)}
            onNext={() => setStep('photos')}
            onBack={onClose}
          />
        );
      
      case 'photos':
        return (
          <PhotoUploadStep
            photos={formData.photos || []}
            onPhotosChange={(photos) => setFormData({ ...formData, photos })}
            onNext={() => setStep('map')}
            onBack={() => setStep('form')}
          />
        );
      
      case 'map':
        return (
          <MapLocationStep
            userLocation={userLocation!}
            markedLocation={formData.markedLocation || userLocation!}
            onLocationChange={(location) => setFormData({ ...formData, markedLocation: location })}
            landmark={formData.landmark || ''}
            onLandmarkChange={(landmark) => setFormData({ ...formData, landmark })}
            onNext={handleSubmit}
            onBack={() => setStep('photos')}
          />
        );
      
      case 'processing':
        return <ProcessingStep />;
      
      case 'success':
        return (
          <SuccessStep
            complaintId={complaintId}
            spamScore={spamScore}
            status={complaintStatus}
            onClose={() => onSubmit(complaintId)}
          />
        );
      
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-hidden">
        {renderStep()}
      </div>
    </div>
  );
}

// Step Components
function LocationPermissionStep({ onAllow, onDeny }: { onAllow: () => void; onDeny: () => void }) {
  return (
    <div className="p-8 text-center">
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <MapPin size={40} className="text-blue-600" />
      </div>
      <h2 className="text-2xl mb-2">Location Permission</h2>
      <p className="text-gray-600 mb-6">
        We need to access your location to verify that you're within Goa and to pin the complaint location accurately.
      </p>
      <div className="space-y-3">
        <button
          onClick={onAllow}
          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <Navigation size={20} />
          Allow Location Access
        </button>
        <button
          onClick={onDeny}
          className="w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function VerifyingLocationStep() {
  return (
    <div className="p-8 text-center">
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
        <MapPin size={40} className="text-blue-600" />
      </div>
      <h2 className="text-2xl mb-2">Verifying Location</h2>
      <p className="text-gray-600 mb-4">Checking if you're within Goa boundaries...</p>
      <div className="flex items-center justify-center gap-2">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}

function LocationErrorStep({ onRetry, onClose }: { onRetry: () => void; onClose: () => void }) {
  return (
    <div className="p-8 text-center">
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle size={40} className="text-red-600" />
      </div>
      <h2 className="text-2xl mb-2">Location Outside Goa</h2>
      <p className="text-gray-600 mb-6">
        Your current location is outside Goa boundaries. Complaints can only be registered within Goa state.
      </p>
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
        <p className="text-sm text-red-600">
          Please ensure you are physically present within Goa to submit a complaint.
        </p>
      </div>
      <div className="space-y-3">
        <button
          onClick={onRetry}
          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Retry Location Check
        </button>
        <button
          onClick={onClose}
          className="w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}

interface ComplaintFormStepProps {
  formData: Partial<ComplaintData>;
  setFormData: (data: Partial<ComplaintData>) => void;
  errors: { [key: string]: string };
  departments: string[];
  categoryByDepartment: string[];
  onNext: () => void;
  onBack: () => void;
}

function ComplaintFormStep({ formData, setFormData, errors, departments, categoryByDepartment, onNext, onBack }: ComplaintFormStepProps) {
  const categories = formData.department ? categoryByDepartment || [] : [];

  return (
    <div className="flex flex-col h-[90vh] max-h-[700px]">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl">Complaint Details</h2>
        <p className="text-sm text-gray-500">Step 1 of 3</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {/* Department */}
        <div>
          <label className="block text-sm mb-2">Department *</label>
          <select
            value={formData.department || ''}
            onChange={(e) => setFormData({ ...formData, department: e.target.value, category: '' })}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.department ? 'border-red-500' : 'border-gray-200'
            }`}
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
        </div>

        {/* Category */}
        {formData.department && (
          <div>
            <label className="block text-sm mb-2">Category *</label>
            <select
              value={formData.category || ''}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.category ? 'border-red-500' : 'border-gray-200'
              }`}
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>
        )}

        {/* Custom Category */}
        {formData.category === 'Other' && (
          <div>
            <label className="block text-sm mb-2">Custom Category Title *</label>
            <input
              type="text"
              value={formData.customCategory || ''}
              onChange={(e) => setFormData({ ...formData, customCategory: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.customCategory ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Enter category title"
            />
            {errors.customCategory && <p className="text-red-500 text-xs mt-1">{errors.customCategory}</p>}
          </div>
        )}

        {/* Description */}
        <div>
          <label className="block text-sm mb-2">
            Description * <span className="text-gray-400">({formData.description?.length || 0}/500)</span>
          </label>
          <textarea
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value.slice(0, 500) })}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] ${
              errors.description ? 'border-red-500' : 'border-gray-200'
            }`}
            placeholder="Describe the issue in detail (minimum 20 characters)"
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>
      </div>

      <div className="p-6 border-t border-gray-100 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function PhotoUploadStep({ photos, onPhotosChange, onNext, onBack }: {
  photos: string[];
  onPhotosChange: (photos: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotosChange([...photos, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    onPhotosChange(photos.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col h-[90vh] max-h-[700px]">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl">Upload Photos</h2>
        <p className="text-sm text-gray-500">Step 2 of 3 (Optional)</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* Upload Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-colors cursor-pointer">
            <Camera size={32} className="text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Open Camera</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileSelect}
            />
          </label>

          <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-colors cursor-pointer">
            <ImageIcon size={32} className="text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Choose from Gallery</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
          </label>
        </div>

        {/* Photo Grid */}
        {photos.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {photos.map((photo, index) => (
              <div key={index} className="relative aspect-square">
                <img
                  src={photo}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  onClick={() => removePhoto(index)}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {photos.length === 0 && (
          <div className="text-center py-12">
            <Upload size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No photos uploaded yet</p>
            <p className="text-gray-400 text-xs mt-1">Photos help us understand the issue better</p>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-gray-100 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function MapLocationStep({ userLocation, markedLocation, onLocationChange, landmark, onLandmarkChange, onNext, onBack }: {
  userLocation: LocationData;
  markedLocation: LocationData;
  onLocationChange: (location: LocationData) => void;
  landmark: string;
  onLandmarkChange: (landmark: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const distance = calculateDistance(userLocation, markedLocation);

  return (
    <div className="flex flex-col h-[90vh] max-h-[700px]">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl">Complaint Location</h2>
        <p className="text-sm text-gray-500">Step 3 of 3</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Simulated Map */}
        <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
            {/* Grid lines to simulate map */}
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}></div>
            
            {/* User location marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded text-xs shadow-lg">
                  Your Location
                </div>
              </div>
            </div>

            {/* Marked location (slightly offset for demo) */}
            <div className="absolute" style={{ top: '45%', left: '55%' }}>
              <div className="relative">
                <MapPin size={32} className="text-red-600 drop-shadow-lg" fill="currentColor" />
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded text-xs shadow-lg">
                  Complaint Location
                </div>
              </div>
            </div>
          </div>

          {/* Map controls */}
          <button className="absolute bottom-4 right-4 px-3 py-2 bg-white rounded-lg shadow-lg text-sm hover:bg-gray-50">
            Adjust Pin
          </button>
        </div>

        {/* Distance Info */}
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-600">
            Distance from your location: <span className="font-medium">{distance.toFixed(0)}m</span>
          </p>
        </div>

        {/* Current Location */}
        <div>
          <label className="block text-sm mb-2">Auto-detected Location</label>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">{userLocation.address}</p>
            <p className="text-xs text-gray-500 mt-1">
              {userLocation.latitude.toFixed(6)}, {userLocation.longitude.toFixed(6)}
            </p>
          </div>
        </div>

        {/* Landmark */}
        <div>
          <label className="block text-sm mb-2">Nearby Landmark (Optional)</label>
          <input
            type="text"
            value={landmark}
            onChange={(e) => onLandmarkChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Near XYZ School, Behind ABC Mall"
          />
        </div>
      </div>

      <div className="p-6 border-t border-gray-100 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Submit Complaint
        </button>
      </div>
    </div>
  );
}

function ProcessingStep() {
  return (
    <div className="p-8 text-center">
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
        <Upload size={40} className="text-blue-600" />
      </div>
      <h2 className="text-2xl mb-2">Processing Complaint</h2>
      <p className="text-gray-600 mb-6">
        Checking for duplicates and verifying details...
      </p>
      <div className="flex items-center justify-center gap-2">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}

function SuccessStep({ complaintId, spamScore, status, onClose }: {
  complaintId: string;
  spamScore: number;
  status: 'valid' | 'review' | 'flagged';
  onClose: () => void;
}) {
  const statusConfig = {
    valid: {
      title: 'Complaint Submitted Successfully!',
      icon: CheckCircle2,
      color: 'text-green-600',
      bg: 'bg-green-100',
      message: 'Your complaint has been registered and is now in progress.'
    },
    review: {
      title: 'Complaint Under Review',
      icon: AlertCircle,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      message: 'Your complaint has been flagged for manual review by our team.'
    },
    flagged: {
      title: 'Complaint Flagged',
      icon: AlertCircle,
      color: 'text-red-600',
      bg: 'bg-red-100',
      message: 'Your complaint requires verification before processing.'
    }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="p-8 text-center">
      <div className={`w-20 h-20 ${config.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
        <Icon size={40} className={config.color} />
      </div>
      <h2 className="text-2xl mb-2">{config.title}</h2>
      <p className="text-gray-600 mb-6">{config.message}</p>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-6">
        <p className="text-sm text-gray-600 mb-1">Complaint ID</p>
        <p className="text-xl text-blue-600 font-mono">{complaintId}</p>
      </div>

      <div className="p-4 bg-gray-50 rounded-lg mb-6 text-left space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Status:</span>
          <span className="font-medium">In Progress</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Verification:</span>
          <span className={config.color}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
        </div>
      </div>

      <div className="p-3 bg-green-50 border border-green-200 rounded-lg mb-6">
        <p className="text-sm text-green-600">
          ✓ SMS notification sent to your registered number
        </p>
      </div>

      <button
        onClick={onClose}
        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Back to Dashboard
      </button>
    </div>
  );
}

// Helper function to calculate distance between two coordinates
function calculateDistance(loc1: LocationData, loc2: LocationData): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (loc1.latitude * Math.PI) / 180;
  const φ2 = (loc2.latitude * Math.PI) / 180;
  const Δφ = ((loc2.latitude - loc1.latitude) * Math.PI) / 180;
  const Δλ = ((loc2.longitude - loc1.longitude) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}