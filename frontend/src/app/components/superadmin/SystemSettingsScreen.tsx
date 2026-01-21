import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Clock, Bell, Settings, ToggleLeft, ToggleRight, CheckCircle } from 'lucide-react';

interface SystemSettings {
  defaultSLADays: number;
  escalationThresholdDays: number;
  autoEscalationEnabled: boolean;
  emailNotificationsEnabled: boolean;
  smsNotificationsEnabled: boolean;
  citizenFeedbackRequired: boolean;
  photoUploadRequired: boolean;
  maxPhotosPerComplaint: number;
  spamDetectionEnabled: boolean;
  duplicateDetectionEnabled: boolean;
  geoFencingEnabled: boolean;
}

interface SystemSettingsScreenProps {
  onBack: () => void;
}

export function SystemSettingsScreen({ onBack }: SystemSettingsScreenProps) {
  const [settings, setSettings] = useState<SystemSettings>({
    defaultSLADays: 7,
    escalationThresholdDays: 10,
    autoEscalationEnabled: true,
    emailNotificationsEnabled: true,
    smsNotificationsEnabled: true,
    citizenFeedbackRequired: false,
    photoUploadRequired: false,
    maxPhotosPerComplaint: 4,
    spamDetectionEnabled: true,
    duplicateDetectionEnabled: true,
    geoFencingEnabled: true
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    const storedSettings = localStorage.getItem('slaSettings');
    if (storedSettings) {
      setSettings(prev => ({ ...prev, ...JSON.parse(storedSettings) }));
    }
  };

  const handleSave = () => {
    setIsSaving(true);

    setTimeout(() => {
      localStorage.setItem('slaSettings', JSON.stringify(settings));
      setIsSaving(false);
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1000);
  };

  const handleToggle = (key: keyof SystemSettings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleNumberChange = (key: keyof SystemSettings, value: number) => {
    setSettings(prev => ({
      ...prev,
      [key]: Math.max(1, value)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl mb-1">System Settings</h1>
              <p className="text-purple-100 text-sm">Configure system-wide parameters and features</p>
            </div>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors disabled:opacity-50"
            >
              <Save size={20} />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Success Banner */}
      {showSuccess && (
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle size={20} className="text-green-600" />
            <p className="text-green-900">Settings saved successfully!</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* SLA Configuration */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Clock size={24} className="text-purple-600" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900">SLA Configuration</h2>
              <p className="text-sm text-gray-600">Service Level Agreement timelines and escalation rules</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default SLA Days
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={settings.defaultSLADays}
                  onChange={(e) => handleNumberChange('defaultSLADays', parseInt(e.target.value) || 1)}
                  className="w-32 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="1"
                />
                <p className="text-sm text-gray-600">
                  Expected resolution time for complaints
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Escalation Threshold Days
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={settings.escalationThresholdDays}
                  onChange={(e) => handleNumberChange('escalationThresholdDays', parseInt(e.target.value) || 1)}
                  className="w-32 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="1"
                />
                <p className="text-sm text-gray-600">
                  Auto-escalate complaints after this many days
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Auto-Escalation</p>
                <p className="text-sm text-gray-600">Automatically escalate overdue complaints</p>
              </div>
              <button
                onClick={() => handleToggle('autoEscalationEnabled')}
                className="focus:outline-none"
              >
                {settings.autoEscalationEnabled ? (
                  <ToggleRight size={40} className="text-purple-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Bell size={24} className="text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900">Notification Settings</h2>
              <p className="text-sm text-gray-600">Configure notification channels and preferences</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-600">Send email updates to citizens and admins</p>
              </div>
              <button
                onClick={() => handleToggle('emailNotificationsEnabled')}
                className="focus:outline-none"
              >
                {settings.emailNotificationsEnabled ? (
                  <ToggleRight size={40} className="text-blue-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">SMS Notifications</p>
                <p className="text-sm text-gray-600">Send SMS updates for complaint status changes</p>
              </div>
              <button
                onClick={() => handleToggle('smsNotificationsEnabled')}
                className="focus:outline-none"
              >
                {settings.smsNotificationsEnabled ? (
                  <ToggleRight size={40} className="text-blue-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Feature Toggles */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Settings size={24} className="text-green-600" />
            </div>
            <div>
              <h2 className="text-xl text-gray-900">Feature Toggles</h2>
              <p className="text-sm text-gray-600">Enable or disable specific system features</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Citizen Feedback Required</p>
                <p className="text-sm text-gray-600">Require feedback for resolved complaints</p>
              </div>
              <button
                onClick={() => handleToggle('citizenFeedbackRequired')}
                className="focus:outline-none"
              >
                {settings.citizenFeedbackRequired ? (
                  <ToggleRight size={40} className="text-green-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Photo Upload Required</p>
                <p className="text-sm text-gray-600">Make photo upload mandatory for new complaints</p>
              </div>
              <button
                onClick={() => handleToggle('photoUploadRequired')}
                className="focus:outline-none"
              >
                {settings.photoUploadRequired ? (
                  <ToggleRight size={40} className="text-green-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Photos Per Complaint
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={settings.maxPhotosPerComplaint}
                  onChange={(e) => handleNumberChange('maxPhotosPerComplaint', parseInt(e.target.value) || 1)}
                  className="w-32 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  min="1"
                  max="10"
                />
                <p className="text-sm text-gray-600">
                  Maximum allowed photos per complaint
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Spam Detection</p>
                <p className="text-sm text-gray-600">Automatically detect and flag spam complaints</p>
              </div>
              <button
                onClick={() => handleToggle('spamDetectionEnabled')}
                className="focus:outline-none"
              >
                {settings.spamDetectionEnabled ? (
                  <ToggleRight size={40} className="text-green-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Duplicate Detection</p>
                <p className="text-sm text-gray-600">Check for similar complaints before submission</p>
              </div>
              <button
                onClick={() => handleToggle('duplicateDetectionEnabled')}
                className="focus:outline-none"
              >
                {settings.duplicateDetectionEnabled ? (
                  <ToggleRight size={40} className="text-green-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Geo-Fencing</p>
                <p className="text-sm text-gray-600">Restrict complaints to Goa boundaries only</p>
              </div>
              <button
                onClick={() => handleToggle('geoFencingEnabled')}
                className="focus:outline-none"
              >
                {settings.geoFencingEnabled ? (
                  <ToggleRight size={40} className="text-green-600" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-medium text-blue-900 mb-2">Important Notes</h3>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Changes will take effect immediately after saving</li>
            <li>SLA changes will apply to new complaints only</li>
            <li>Feature toggles may affect citizen and admin user experience</li>
            <li>Some features require system restart to fully activate</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
