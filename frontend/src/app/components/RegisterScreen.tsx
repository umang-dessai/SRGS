import { useState } from 'react';
import { Eye, EyeOff, User, Mail, Phone, Lock, ArrowLeft, Check, X } from 'lucide-react';

interface RegisterScreenProps {
  onBack: () => void;
  onRegisterSuccess: (data: { name: string; email: string; phone: string; password: string }) => void;
}

export function RegisterScreen({ onBack, onRegisterSuccess }: RegisterScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validatePassword = (password: string) => {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*]/.test(password)
    };
  };

  const passwordValidations = validatePassword(formData.password);
  const isPasswordStrong = Object.values(passwordValidations).every(v => v);

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validateField(field);
  };

  const validateField = (field: string) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'name':
        if (!formData.name.trim()) {
          newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
          newErrors.name = 'Name must be at least 2 characters';
        } else {
          delete newErrors.name;
        }
        break;

      case 'email':
        if (!formData.email) {
          newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = 'Invalid email format';
        } else {
          delete newErrors.email;
        }
        break;

      case 'phone':
        if (!formData.phone) {
          newErrors.phone = 'Phone number is required';
        } else if (!/^\+?1?\s*\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/.test(formData.phone)) {
          newErrors.phone = 'Invalid phone number format';
        } else {
          delete newErrors.phone;
        }
        break;

      case 'password':
        if (!formData.password) {
          newErrors.password = 'Password is required';
        } else if (!isPasswordStrong) {
          newErrors.password = 'Password does not meet security requirements';
        } else {
          delete newErrors.password;
        }
        break;

      case 'confirmPassword':
        if (!formData.confirmPassword) {
          newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        } else {
          delete newErrors.confirmPassword;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (touched[field]) {
      setTimeout(() => validateField(field), 0);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    // Validate all fields
    Object.keys(formData).forEach(validateField);

    // Check if there are any errors
    const hasErrors = Object.keys(formData).some(field => {
      validateField(field);
      return errors[field];
    });

    if (hasErrors || Object.keys(errors).length > 0) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      onRegisterSuccess({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8">
          <button
            onClick={onBack}
            className="mb-4 p-2 hover:bg-white/20 rounded-lg transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            <span className="text-sm">Back to Login</span>
          </button>
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User size={40} />
          </div>
          <h1 className="text-2xl mb-2 text-center">Create Account</h1>
          <p className="text-blue-100 text-sm text-center">Register as a citizen</p>
        </div>

        {/* Form */}
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  touched.name && errors.name ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="John Smith"
              />
              {touched.name && errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  touched.email && errors.email ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="your.email@example.com"
              />
              {touched.email && errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm mb-2">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  touched.phone && errors.phone ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder="+1 (555) 123-4567"
              />
              {touched.phone && errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  onBlur={() => handleBlur('password')}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    touched.password && errors.password ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {touched.password && errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}

              {/* Password Strength Indicators */}
              {formData.password && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg space-y-1.5">
                  <p className="text-xs text-gray-600 mb-2">Password requirements:</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="flex items-center gap-1.5">
                      {passwordValidations.length ? (
                        <Check size={12} className="text-green-600" />
                      ) : (
                        <X size={12} className="text-gray-400" />
                      )}
                      <span className={`text-xs ${passwordValidations.length ? 'text-green-600' : 'text-gray-500'}`}>
                        8+ characters
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {passwordValidations.uppercase ? (
                        <Check size={12} className="text-green-600" />
                      ) : (
                        <X size={12} className="text-gray-400" />
                      )}
                      <span className={`text-xs ${passwordValidations.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                        Uppercase
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {passwordValidations.lowercase ? (
                        <Check size={12} className="text-green-600" />
                      ) : (
                        <X size={12} className="text-gray-400" />
                      )}
                      <span className={`text-xs ${passwordValidations.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                        Lowercase
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {passwordValidations.number ? (
                        <Check size={12} className="text-green-600" />
                      ) : (
                        <X size={12} className="text-gray-400" />
                      )}
                      <span className={`text-xs ${passwordValidations.number ? 'text-green-600' : 'text-gray-500'}`}>
                        Number
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 col-span-2">
                      {passwordValidations.special ? (
                        <Check size={12} className="text-green-600" />
                      ) : (
                        <X size={12} className="text-gray-400" />
                      )}
                      <span className={`text-xs ${passwordValidations.special ? 'text-green-600' : 'text-gray-500'}`}>
                        Special character (!@#$%^&*)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm mb-2">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  onBlur={() => handleBlur('confirmPassword')}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    touched.confirmPassword && errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {touched.confirmPassword && errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>

            {/* Terms */}
            <p className="text-xs text-gray-500 text-center">
              By creating an account, you agree to our{' '}
              <button type="button" className="text-blue-600 hover:underline">
                Terms of Service
              </button>{' '}
              and{' '}
              <button type="button" className="text-blue-600 hover:underline">
                Privacy Policy
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
