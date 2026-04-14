import React, { useState } from 'react';
import { Plus, Mail, AlertCircle, CheckCircle, Settings, Chrome, Key, Eye, EyeOff, Server, Cloud, Globe } from 'lucide-react';
import { GmailAccount } from '../types/email';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ElectronService } from '../services/electronService';

const GmailAccounts: React.FC = () => {
  const [accounts, setAccounts] = useLocalStorage<GmailAccount[]>('gmail-accounts', []);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    service: 'web-automation' as 'web-automation' | 'smtp' | 'api',
    password: '',
    appPassword: '',
    apiKey: '',
    dailyLimit: 300
  });
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [testingLogin, setTestingLogin] = useState<Record<string, boolean>>({});

  const handleAddAccount = () => {
    const newAccount: GmailAccount = {
      id: Date.now().toString(),
      email: formData.email,
      name: formData.name,
      service: formData.service,
      password: formData.password,
      appPassword: formData.appPassword,
      apiKey: formData.apiKey,
      isActive: true,
      dailyLimit: formData.dailyLimit,
      sentToday: 0,
      lastUsed: new Date(),
      status: 'disconnected'
    };

    setAccounts([...accounts, newAccount]);
    setShowModal(false);
    setFormData({
      email: '',
      name: '',
      service: 'web-automation',
      password: '',
      appPassword: '',
      apiKey: '',
      dailyLimit: 300
    });
  };

  const testLogin = async (id: string) => {
    const account = accounts.find(a => a.id === id);
    if (!account) return;

    if (!ElectronService.isElectron()) {
      alert('Gmail automation is only available in the desktop application.');
      return;
    }

    setTestingLogin(prev => ({ ...prev, [id]: true }));

    try {
      const result = await ElectronService.loginToGmail(account.email, account.password);
      
      if (result.success) {
        setAccounts(accounts.map(acc => 
          acc.id === id 
            ? { ...acc, status: 'connected' as const }
            : acc
        ));
        alert('Successfully logged into Gmail!');
      } else {
        setAccounts(accounts.map(acc => 
          acc.id === id 
            ? { ...acc, status: 'error' as const }
            : acc
        ));
        alert(`Login failed: ${result.message}`);
      }
    } catch (error) {
      alert(`Login error: ${error}`);
    } finally {
      setTestingLogin(prev => ({ ...prev, [id]: false }));
    }
  };

  const toggleAccount = (id: string) => {
    setAccounts(accounts.map(account => 
      account.id === id 
        ? { ...account, isActive: !account.isActive }
        : account
    ));
  };

  const togglePasswordVisibility = (accountId: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [accountId]: !prev[accountId]
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-600';
      case 'error': return 'text-red-600';
      default: return 'text-yellow-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return CheckCircle;
      case 'error': return AlertCircle;
      default: return AlertCircle;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gmail Accounts</h1>
          <p className="text-gray-600">Manage your Gmail accounts for bulk email sending</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Account</span>
        </button>
      </div>

      {/* Account Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((account) => {
          const StatusIcon = getStatusIcon(account.status);
          return (
            <div key={account.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{account.name}</h3>
                    <p className="text-sm text-gray-600">{account.email}</p>
                    <p className="text-xs text-blue-600 capitalize">{account.service?.replace('-', ' ') || 'Web Automation'}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <StatusIcon className={`h-5 w-5 ${getStatusColor(account.status)}`} />
                  <span className={`text-sm font-medium ${getStatusColor(account.status)}`}>
                    {account.status}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Daily Limit</span>
                  <span className="text-sm font-medium">{account.dailyLimit}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Password</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-mono">
                      {showPasswords[account.id] ? account.password : '••••••••'}
                    </span>
                    <button
                      onClick={() => togglePasswordVisibility(account.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      {showPasswords[account.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sent Today</span>
                  <span className="text-sm font-medium">{account.sentToday}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(account.sentToday / account.dailyLimit) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="mt-4 flex space-x-2">
                {account.status === 'disconnected' ? (
                  <button
                    disabled={testingLogin[account.id]}
                    onClick={() => testLogin(account.id)}
                    className={`flex-1 px-3 py-2 rounded-lg transition-colors text-sm flex items-center justify-center space-x-1 ${
                      testingLogin[account.id]
                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {testingLogin[account.id] ? (
                      <>
                        <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>Testing...</span>
                      </>
                    ) : (
                      <>
                        <Chrome className="h-4 w-4" />
                        <span>Test Login</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => toggleAccount(account.id)}
                    className={`flex-1 px-3 py-2 rounded-lg transition-colors text-sm ${
                      account.isActive
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {account.isActive ? 'Pause' : 'Activate'}
                  </button>
                )}
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Settings className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Account Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Add Gmail Account</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Gmail Service Type
                </label>
                <div className="grid grid-cols-1 gap-3">
                  <label className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="service"
                      value="web-automation"
                      checked={formData.service === 'web-automation'}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value as any })}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Chrome className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-gray-900">Web Automation (Recommended)</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Uses browser automation to send emails through Gmail web interface. 
                        Most reliable for bulk sending.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="service"
                      value="smtp"
                      checked={formData.service === 'smtp'}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value as any })}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Server className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-gray-900">Gmail SMTP</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Uses Gmail SMTP servers. Requires App Password. 
                        Limited to 500 emails per day.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="service"
                      value="api"
                      checked={formData.service === 'api'}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value as any })}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Cloud className="h-4 w-4 text-purple-600" />
                        <span className="font-medium text-gray-900">Gmail API</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Uses Gmail API with OAuth2. Most secure but requires 
                        Google Cloud setup and API credentials.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gmail Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter Gmail address"
                />
              </div>

              {formData.service === 'web-automation' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gmail Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter Gmail password"
                  />
                  <p className="text-sm text-yellow-600 mt-1 flex items-center space-x-1">
                    <AlertCircle className="h-4 w-4" />
                    <span>Use App Password for better security with 2FA enabled</span>
                  </p>
                </div>
              )}

              {formData.service === 'smtp' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gmail App Password
                  </label>
                  <input
                    type="password"
                    value={formData.appPassword}
                    onChange={(e) => setFormData({ ...formData, appPassword: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter 16-character App Password"
                  />
                  <p className="text-sm text-blue-600 mt-1 flex items-center space-x-1">
                    <Key className="h-4 w-4" />
                    <span>Generate App Password in Google Account Security settings</span>
                  </p>
                </div>
              )}

              {formData.service === 'api' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gmail API Key / OAuth2 Credentials
                  </label>
                  <textarea
                    value={formData.apiKey}
                    onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Paste your OAuth2 credentials JSON or API key"
                  />
                  <p className="text-sm text-purple-600 mt-1 flex items-center space-x-1">
                    <Cloud className="h-4 w-4" />
                    <span>Requires Google Cloud Console setup and OAuth2 configuration</span>
                  </p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Daily Sending Limit
                </label>
                <input
                  type="number"
                  value={formData.dailyLimit}
                  onChange={(e) => setFormData({ ...formData, dailyLimit: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  max="500"
                />
                <p className="text-sm text-gray-500 mt-1">
                  {formData.service === 'web-automation' 
                    ? 'Web automation can handle higher volumes with proper delays'
                    : 'Gmail SMTP/API limit is typically 500 emails per day'
                  }
                </p>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddAccount}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Setup Instructions */}
      <div className="mt-8 space-y-6">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center space-x-2">
            <Globe className="h-5 w-5" />
            <span>Gmail Service Comparison</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Chrome className="h-4 w-4 text-blue-600" />
                <span className="font-medium">Web Automation</span>
              </div>
              <ul className="space-y-1 text-blue-800">
                <li>• Highest success rate</li>
                <li>• Handles large volumes</li>
                <li>• Requires desktop app</li>
                <li>• Uses browser automation</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Server className="h-4 w-4 text-green-600" />
                <span className="font-medium">SMTP</span>
              </div>
              <ul className="space-y-1 text-green-800">
                <li>• Simple setup</li>
                <li>• 500 emails/day limit</li>
                <li>• Requires App Password</li>
                <li>• Direct server connection</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Cloud className="h-4 w-4 text-purple-600" />
                <span className="font-medium">API</span>
              </div>
              <ul className="space-y-1 text-purple-800">
                <li>• Most secure</li>
                <li>• Complex setup</li>
                <li>• OAuth2 required</li>
                <li>• Google Cloud Console</li>
              </ul>
            </div>
          </div>
        </div>

        {ElectronService.isElectron() ? (
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-3 flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Desktop Application Active</span>
            </h3>
            <div className="space-y-2 text-sm text-green-800">
              <p>• Gmail automation is fully functional in this desktop application</p>
              <p>• Use "Test Login" to verify account credentials</p>
              <p>• Campaigns will automatically control Chrome browser for sending</p>
              <p>• Always use App Passwords for better security</p>
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
            <h3 className="text-lg font-semibold text-amber-900 mb-3 flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>Desktop Application Required</span>
            </h3>
            <div className="space-y-2 text-sm text-amber-800">
              <p>• Gmail automation requires the desktop version of this application</p>
              <p>• Download and run the desktop app for full functionality</p>
              <p>• Web version is limited to data management only</p>
              <p>• Always use App Passwords instead of regular passwords for better security</p>
            </div>
          </div>
        )}

        <div className="bg-blue-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Gmail Web Automation Setup</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>• Enable 2-factor authentication on your Gmail accounts</p>
            <p>• Generate App Passwords for each account (more secure than regular passwords)</p>
            <p>• Use Chrome browser with automation tools like Selenium or Puppeteer</p>
            <p>• Implement delays between actions to avoid detection</p>
            <p>• Monitor for CAPTCHA challenges and account restrictions</p>
            <p>• Rotate between accounts to distribute sending load</p>
          </div>
        </div>

        <div className="bg-green-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-3">Automation Workflow</h3>
          <div className="space-y-2 text-sm text-green-800">
            <p>1. Desktop app opens Chrome and navigates to gmail.com</p>
            <p>2. Automated login using stored credentials</p>
            <p>3. Click "Compose" button to start new email</p>
            <p>4. Fill recipient, subject (with randomization), and body</p>
            <p>5. Attach converted files (PDF, images) if specified</p>
            <p>6. Send email and wait for specified delay</p>
            <p>7. Repeat process with next contact and account rotation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GmailAccounts;