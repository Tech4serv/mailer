import React, { useState } from 'react';
import { Plus, Play, Pause, BarChart3, Calendar, Users, Chrome, AlertTriangle } from 'lucide-react';
import { EmailCampaign } from '../types/email';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ElectronService } from '../services/electronService';
import { RandomizationService } from '../services/randomizationService';

const Campaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useLocalStorage<EmailCampaign[]>('campaigns', []);
  const [showModal, setShowModal] = useState(false);
  const [sendingCampaigns, setSendingCampaigns] = useState<Record<string, boolean>>({});

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'sending': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      case 'paused': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartCampaign = async (id: string) => {
    const campaign = campaigns.find(c => c.id === id);
    if (!campaign) return;

    if (!ElectronService.isElectron()) {
      alert('Campaign automation is only available in the desktop application.');
      return;
    }

    if (!confirm('This will start the automated Gmail sending process. Continue?')) {
      return;
    }

    setSendingCampaigns(prev => ({ ...prev, [id]: true }));

    setCampaigns(campaigns.map(campaign => 
      campaign.id === id 
        ? { ...campaign, status: 'sending' as const }
        : campaign
    ));
    
    try {
      await runCampaign(campaign);
    } catch (error) {
      alert(`Campaign error: ${error}`);
    } finally {
      setSendingCampaigns(prev => ({ ...prev, [id]: false }));
    }
  };

  const runCampaign = async (campaign: EmailCampaign) => {
    // This would implement the full campaign logic
    // For now, we'll simulate the process
    
    const totalEmails = campaign.progress.total;
    let sentCount = 0;

    for (let i = 0; i < totalEmails; i++) {
      // Simulate sending each email
      const contact = campaign.contacts[i % campaign.contacts.length];
      const account = campaign.gmailAccounts[i % campaign.gmailAccounts.length];
      
      if (contact && account) {
        // Get randomized content
        const subject = getRandomizedSubject(campaign.template);
        const body = getRandomizedBody(campaign.template);
        
        try {
          const result = await ElectronService.sendEmail(
            contact.email,
            subject,
            body
          );
          
          if (result.success) {
            sentCount++;
            
            // Update progress
            setCampaigns(current => current.map(c => 
              c.id === campaign.id 
                ? { 
                    ...c, 
                    progress: { ...c.progress, sent: sentCount }
                  }
                : c
            ));
          }
        } catch (error) {
          console.error('Email send error:', error);
        }
        
        // Delay between emails
        await new Promise(resolve => 
          setTimeout(resolve, campaign.settings.delayBetweenEmails * 1000)
        );
      }
    }

    // Mark campaign as completed
    setCampaigns(current => current.map(c => 
      c.id === campaign.id 
        ? { ...c, status: 'completed' as const }
        : c
    ));
  };

  const getRandomizedSubject = (template: any) => {
    if (template.subjectVariations && template.subjectVariations.length > 0) {
      const randomIndex = Math.floor(Math.random() * template.subjectVariations.length);
      const selectedSubject = template.subjectVariations[randomIndex] || template.subject;
      return RandomizationService.processText(selectedSubject);
    }
    return RandomizationService.processText(template.subject);
  };

  const getRandomizedBody = (template: any) => {
    if (template.bodyVariations && template.bodyVariations.length > 0) {
      const randomIndex = Math.floor(Math.random() * template.bodyVariations.length);
      const selectedBody = template.bodyVariations[randomIndex] || template.body;
      return RandomizationService.processText(selectedBody);
    }
    return RandomizationService.processText(template.body);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Campaigns</h1>
          <p className="text-gray-600">Create and manage your bulk email campaigns</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{campaign.name}</h3>
                <p className="text-sm text-gray-600">{campaign.template.name}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(campaign.status)}`}>
                {campaign.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Recipients</span>
                </div>
                <span className="text-sm font-medium">{campaign.progress.total}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Sent</span>
                </div>
                <span className="text-sm font-medium">{campaign.progress.sent}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Open Rate</span>
                </div>
                <span className="text-sm font-medium">
                  {campaign.progress.sent > 0 
                    ? `${Math.round((campaign.progress.opened / campaign.progress.sent) * 100)}%`
                    : '0%'
                  }
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{campaign.progress.sent}/{campaign.progress.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(campaign.progress.sent / campaign.progress.total) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              {campaign.status === 'draft' || campaign.status === 'scheduled' ? (
                <button
                  disabled={sendingCampaigns[campaign.id]}
                  onClick={() => handleStartCampaign(campaign.id)}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2 ${
                    sendingCampaigns[campaign.id]
                      ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {sendingCampaigns[campaign.id] ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                      <span>Starting...</span>
                    </>
                  ) : (
                    <>
                      <Chrome className="h-4 w-4" />
                      <span>Start Automation</span>
                    </>
                  )}
                </button>
              ) : campaign.status === 'sending' ? (
                <button className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
                  <Pause className="h-4 w-4" />
                  <span>Pause</span>
                </button>
              ) : (
                <button className="flex-1 bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed">
                  Completed
                </button>
              )}
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                View Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {campaigns.length === 0 && (
        <div className="text-center py-12">
          {!ElectronService.isElectron() && (
            <div className="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-center justify-center space-x-2 text-amber-800 mb-2">
                <AlertTriangle className="h-5 w-5" />
                <span className="font-medium">Desktop Application Required</span>
              </div>
              <p className="text-sm text-amber-700">
                Gmail automation requires the desktop version of this application
              </p>
            </div>
          )}
          <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <BarChart3 className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns yet</h3>
          <p className="text-gray-600 mb-4">Create your first email campaign to get started</p>
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Campaign
          </button>
        </div>
      )}

      {/* Create Campaign Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Create New Campaign</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter campaign name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Template
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Select a template</option>
                  <option>Product Launch</option>
                  <option>Newsletter</option>
                  <option>Welcome Series</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact List
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Select contact list</option>
                  <option>All Contacts</option>
                  <option>Subscribers</option>
                  <option>Customers</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delay Between Emails (seconds)
                  </label>
                  <input
                    type="number"
                    min="30"
                    max="300"
                    defaultValue="60"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Emails Per Account
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    defaultValue="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Randomization Options
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    <span className="text-sm">Randomize subject lines</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    <span className="text-sm">Randomize email body</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">Randomize sending delays</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Create mock campaign
                    const newCampaign: EmailCampaign = {
                      id: Date.now().toString(),
                      name: 'New Campaign',
                      template: {
                        id: '1',
                        name: 'Default Template',
                        subject: 'Sample Subject',
                        body: 'Sample Body',
                        subjectVariations: [],
                        bodyVariations: [],
                        attachmentTemplates: [],
                        createdAt: new Date(),
                        updatedAt: new Date()
                      },
                      contacts: [],
                      gmailAccounts: [],
                      settings: {
                        delayBetweenEmails: 60,
                        randomizeDelay: true,
                        randomizeSubject: true,
                        randomizeBody: true,
                        randomizeAttachments: false,
                        sendingHours: { start: '09:00', end: '17:00' },
                        maxEmailsPerAccount: 100
                      },
                      status: 'draft',
                      progress: {
                        total: 500,
                        sent: 0,
                        failed: 0,
                        opened: 0,
                        clicked: 0
                      },
                      createdAt: new Date()
                    };
                    setCampaigns([...campaigns, newCampaign]);
                    setShowModal(false);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Create Campaign
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaigns;