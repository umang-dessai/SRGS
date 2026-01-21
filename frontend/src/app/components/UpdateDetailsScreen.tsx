import { ArrowLeft, Lock, Phone, Mail, Bell, ChevronRight } from 'lucide-react';

interface UpdateDetailsScreenProps {
  onBack: () => void;
  onNavigateToChangePassword: () => void;
  onNavigateToUpdatePhone: () => void;
  onNavigateToUpdateEmail: () => void;
}

export function UpdateDetailsScreen({ 
  onBack, 
  onNavigateToChangePassword,
  onNavigateToUpdatePhone,
  onNavigateToUpdateEmail
}: UpdateDetailsScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h2>Update Details</h2>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Account Security */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-blue-50">
          <h3 className="mb-4">Account Security</h3>
          <button 
            onClick={onNavigateToChangePassword}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Lock size={20} className="text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-sm">Change Password</p>
                <p className="text-xs text-gray-500">Update your account password</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-blue-50">
          <h3 className="mb-4">Contact Information</h3>
          <div className="space-y-3">
            <button 
              onClick={onNavigateToUpdatePhone}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Phone size={20} className="text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm">Update Phone Number</p>
                  <p className="text-xs text-gray-500">+1 (555) 123-4567</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            <button 
              onClick={onNavigateToUpdateEmail}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Mail size={20} className="text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm">Update Email Address</p>
                  <p className="text-xs text-gray-500">john.smith@email.com</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-blue-50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Bell size={20} className="text-blue-600" />
            </div>
            <h3>Notification Preferences</h3>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                defaultChecked 
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div>
                <p className="text-sm">SMS Notifications</p>
                <p className="text-xs text-gray-500">Receive updates via text message</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                defaultChecked 
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div>
                <p className="text-sm">Email Notifications</p>
                <p className="text-xs text-gray-500">Receive updates via email</p>
              </div>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6">
          <button 
            onClick={onBack}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
