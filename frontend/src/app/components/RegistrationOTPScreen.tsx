import { useState, useRef, useEffect } from 'react';
import { CheckCircle2, Mail, Phone, AlertCircle } from 'lucide-react';

interface RegistrationOTPScreenProps {
  userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
  };
  onVerificationSuccess: () => void;
}

export function RegistrationOTPScreen({ userData, onVerificationSuccess }: RegistrationOTPScreenProps) {
  const [verificationMethod, setVerificationMethod] = useState<'email' | 'phone'>('email');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(60);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  useEffect(() => {
    // Auto-focus first input on mount
    otpRefs.current[0]?.focus();
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all filled
    if (index === 5 && value) {
      const fullOtp = [...newOtp.slice(0, 5), value].join('');
      if (fullOtp.length === 6) {
        setTimeout(() => handleVerify(fullOtp), 100);
      }
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split('').concat(Array(6 - pastedData.length).fill(''));
    setOtp(newOtp.slice(0, 6));
    
    // Focus last filled input or first empty
    const nextIndex = Math.min(pastedData.length, 5);
    otpRefs.current[nextIndex]?.focus();
  };

  const handleVerify = async (otpValue?: string) => {
    const otpToVerify = otpValue || otp.join('');

    if (otpToVerify.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    setIsVerifying(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      // For demo: accept 123456
      if (otpToVerify === '123456') {
        // Get existing citizen profiles
        const citizenProfiles = JSON.parse(localStorage.getItem('citizenProfiles') || '[]');
        
        // Generate new user ID
        const newUserId = `CIT${String(citizenProfiles.length + 1).padStart(3, '0')}`;
        
        // Create new user profile
        const newUser = {
          id: newUserId,
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          password: userData.password,
          address: 'Address not provided',
          ward: 'Ward 1',
          district: 'North Goa',
          memberSince: new Date().toISOString().split('T')[0],
          accountStatus: 'active',
          misuseScore: 0
        };
        
        // Add to citizen profiles
        citizenProfiles.push(newUser);
        localStorage.setItem('citizenProfiles', JSON.stringify(citizenProfiles));
        
        // Store user data
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', userData.email);
        localStorage.setItem('userPhone', userData.phone);
        localStorage.setItem('userName', userData.name);
        localStorage.setItem('userId', newUserId);
        
        setShowSuccess(true);
        setTimeout(() => {
          onVerificationSuccess();
        }, 2000);
      } else {
        setError('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '', '']);
        otpRefs.current[0]?.focus();
        setIsVerifying(false);
      }
    }, 1000);
  };

  const handleResendOtp = () => {
    setTimer(60);
    setOtp(['', '', '', '', '', '']);
    setError('');
    otpRefs.current[0]?.focus();
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl mb-2">Account Created!</h2>
          <p className="text-gray-600 mb-4">Welcome to Grievance Portal, {userData.name}</p>
          <div className="space-y-2 text-sm text-gray-500">
            <p>Your account has been successfully created and verified.</p>
            <p>Redirecting to dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail size={40} />
          </div>
          <h1 className="text-2xl mb-2">Verify Your Account</h1>
          <p className="text-blue-100 text-sm">
            Enter the verification code to complete registration
          </p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Verification Method Toggle */}
          <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setVerificationMethod('email');
                setOtp(['', '', '', '', '', '']);
                setError('');
                setTimer(60);
              }}
              className={`flex-1 py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2 ${
                verificationMethod === 'email'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              <Mail size={18} />
              <span className="text-sm">Email</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setVerificationMethod('phone');
                setOtp(['', '', '', '', '', '']);
                setError('');
                setTimer(60);
              }}
              className={`flex-1 py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2 ${
                verificationMethod === 'phone'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              <Phone size={18} />
              <span className="text-sm">SMS</span>
            </button>
          </div>

          {/* Info */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-600 mb-1">
              Code sent to:
            </p>
            <p className="text-sm text-blue-800">
              {verificationMethod === 'email' ? userData.email : userData.phone}
            </p>
          </div>

          {/* OTP Input */}
          <div className="mb-6">
            <label className="block text-sm mb-3 text-center">Enter 6-digit code</label>
            <div className="flex gap-2 justify-center" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={el => { otpRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  disabled={isVerifying}
                  className={`w-12 h-12 text-center text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                    error ? 'border-red-500' : 'border-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Timer / Resend */}
          <div className="text-center mb-6">
            {timer > 0 ? (
              <p className="text-sm text-gray-500">
                Resend code in <span className="text-blue-600 font-medium">{timer}s</span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                className="text-sm text-blue-600 hover:underline font-medium"
              >
                Resend OTP
              </button>
            )}
          </div>

          {/* Verify Button */}
          <button
            onClick={() => handleVerify()}
            disabled={isVerifying || otp.some(d => !d)}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
          >
            {isVerifying ? 'Verifying...' : 'Verify & Create Account'}
          </button>

          {/* Demo Note */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              For testing, use OTP: <span className="text-blue-600 font-medium">123456</span>
            </p>
          </div>

          {/* Change method hint */}
          <p className="text-xs text-gray-500 text-center mt-4">
            Didn't receive code? Try switching verification method above
          </p>
        </div>
      </div>
    </div>
  );
}
