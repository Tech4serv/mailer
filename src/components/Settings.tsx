import React, { useState } from 'react';
import { Save, RefreshCw, Download, Upload, Shield, Globe, Palette, Bell, Database, Zap } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AppSettings {
  appName: string;
  companyName: string;
  supportEmail: string;
  website: string;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  timezone: string;
  emailSettings: {
    defaultDelay: number;
    maxRetries: number;
    batchSize: number;
    enableTracking: boolean;
  };
  securitySettings: {
    enableEncryption: boolean;
    sessionTimeout: number;
    requirePassword: boolean;
  };
  notificationSettings: {
    emailNotifications: boolean;
    desktopNotifications: boolean;
    soundEnabled: boolean;
  };
  advancedSettings: {
    debugMode: boolean;
    logLevel: 'error' | 'warn' | 'info' | 'debug';
    autoBackup: boolean;
    backupInterval: number;
  };
}

const Settings: React.FC = () => {
  const [settings, setSettings] = useLocalStorage<AppSettings>('app-settings', {
    appName: 'Techy BulkMailer Pro',
    companyName: 'Your Company',
    supportEmail: 'support@yourcompany.com',
    website: 'https://yourcompany.com',
    theme: 'light',
    language: 'en',
    timezone: 'America/New_York',
    emailSettings: {
      defaultDelay: 60,
      maxRetries: 3,
      batchSize: 50,
      enableTracking: true,
    },
    securitySettings: {
      enableEncryption: true,
      sessionTimeout: 30,
      requirePassword: false,
    },
    notificationSettings: {
      emailNotifications: true,
      desktopNotifications: true,
      soundEnabled: true,
    },
    advancedSettings: {
      debugMode: false,
      logLevel: 'info',
      autoBackup: true,
      backupInterval: 24,
    },
  });

  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    alert('Settings saved successfully!');
  };

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bulkmailer-settings.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedSettings = JSON.parse(e.target?.result as string);
          setSettings(importedSettings);
          alert('Settings imported successfully!');
        } catch (error) {
          alert('Error importing settings. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'email', label: 'Email', icon: Zap },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'advanced', label: 'Advanced', icon: Database },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Configure your application preferences and behavior</p>
        </div>
        <div className="flex space-x-3">
          <label className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer flex items-center space-x-2">
            <Upload className="h-4 w-4" />
            <span>Import</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportSettings}
              className="hidden"
            />
          </label>
          <button
            onClick={handleExportSettings}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">General Settings</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Application Name
                    </label>
                    <input
                      type="text"
                      value={settings.appName}
                      onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={settings.companyName}
                      onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Support Email
                    </label>
                    <input
                      type="email"
                      value={settings.supportEmail}
                      onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Website
                    </label>
                    <input
                      type="url"
                      value={settings.website}
                      onChange={(e) => setSettings({ ...settings, website: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Theme
                    </label>
                    <select
                      value={settings.theme}
                      onChange={(e) => setSettings({ ...settings, theme: e.target.value as any })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Language
                    </label>
                    <select
                      value={settings.language}
                      onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'email' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Settings</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Delay Between Emails (seconds)
                    </label>
                    <input
                      type="number"
                      min="30"
                      max="300"
                      value={settings.emailSettings.defaultDelay}
                      onChange={(e) => setSettings({
                        ...settings,
                        emailSettings: { ...settings.emailSettings, defaultDelay: parseInt(e.target.value) }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Retry Attempts
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={settings.emailSettings.maxRetries}
                      onChange={(e) => setSettings({
                        ...settings,
                        emailSettings: { ...settings.emailSettings, maxRetries: parseInt(e.target.value) }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Batch Size
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="100"
                      value={settings.emailSettings.batchSize}
                      onChange={(e) => setSettings({
                        ...settings,
                        emailSettings: { ...settings.emailSettings, batchSize: parseInt(e.target.value) }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="enableTracking"
                      checked={settings.emailSettings.enableTracking}
                      onChange={(e) => setSettings({
                        ...settings,
                        emailSettings: { ...settings.emailSettings, enableTracking: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="enableTracking" className="text-sm font-medium text-gray-700">
                      Enable Email Tracking
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="enableEncryption"
                      checked={settings.securitySettings.enableEncryption}
                      onChange={(e) => setSettings({
                        ...settings,
                        securitySettings: { ...settings.securitySettings, enableEncryption: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="enableEncryption" className="text-sm font-medium text-gray-700">
                      Enable Data Encryption
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="requirePassword"
                      checked={settings.securitySettings.requirePassword}
                      onChange={(e) => setSettings({
                        ...settings,
                        securitySettings: { ...settings.securitySettings, requirePassword: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="requirePassword" className="text-sm font-medium text-gray-700">
                      Require Password on Startup
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Session Timeout (minutes)
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="120"
                      value={settings.securitySettings.sessionTimeout}
                      onChange={(e) => setSettings({
                        ...settings,
                        securitySettings: { ...settings.securitySettings, sessionTimeout: parseInt(e.target.value) }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="emailNotifications"
                      checked={settings.notificationSettings.emailNotifications}
                      onChange={(e) => setSettings({
                        ...settings,
                        notificationSettings: { ...settings.notificationSettings, emailNotifications: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="emailNotifications" className="text-sm font-medium text-gray-700">
                      Email Notifications
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="desktopNotifications"
                      checked={settings.notificationSettings.desktopNotifications}
                      onChange={(e) => setSettings({
                        ...settings,
                        notificationSettings: { ...settings.notificationSettings, desktopNotifications: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="desktopNotifications" className="text-sm font-medium text-gray-700">
                      Desktop Notifications
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="soundEnabled"
                      checked={settings.notificationSettings.soundEnabled}
                      onChange={(e) => setSettings({
                        ...settings,
                        notificationSettings: { ...settings.notificationSettings, soundEnabled: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="soundEnabled" className="text-sm font-medium text-gray-700">
                      Sound Notifications
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Advanced Settings</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="debugMode"
                      checked={settings.advancedSettings.debugMode}
                      onChange={(e) => setSettings({
                        ...settings,
                        advancedSettings: { ...settings.advancedSettings, debugMode: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="debugMode" className="text-sm font-medium text-gray-700">
                      Enable Debug Mode
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="autoBackup"
                      checked={settings.advancedSettings.autoBackup}
                      onChange={(e) => setSettings({
                        ...settings,
                        advancedSettings: { ...settings.advancedSettings, autoBackup: e.target.checked }
                      })}
                      className="mr-2"
                    />
                    <label htmlFor="autoBackup" className="text-sm font-medium text-gray-700">
                      Enable Auto Backup
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Log Level
                    </label>
                    <select
                      value={settings.advancedSettings.logLevel}
                      onChange={(e) => setSettings({
                        ...settings,
                        advancedSettings: { ...settings.advancedSettings, logLevel: e.target.value as any }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="error">Error</option>
                      <option value="warn">Warning</option>
                      <option value="info">Info</option>
                      <option value="debug">Debug</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Backup Interval (hours)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="168"
                      value={settings.advancedSettings.backupInterval}
                      onChange={(e) => setSettings({
                        ...settings,
                        advancedSettings: { ...settings.advancedSettings, backupInterval: parseInt(e.target.value) }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Reset</span>
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                    isSaving
                      ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>Save Settings</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;