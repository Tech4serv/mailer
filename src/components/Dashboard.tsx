import React from 'react';
import { BarChart3, Mail, Users, TrendingUp, Activity, Clock, AlertCircle, CheckCircle, Zap, Plus, Settings } from 'lucide-react';
import { ElectronService } from '../services/electronService';

const Dashboard: React.FC = () => {
  const systemHealth = [
    { service: 'Email Queue', status: 'operational', count: 'Ready' },
    { service: 'Gmail Accounts', status: 'operational', count: 'Ready' },
    { service: 'Conversion Service', status: 'operational', count: 'Ready' },
    { service: 'Database', status: 'operational', count: 'Ready' }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your email marketing control center</p>
      </div>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 mb-8 text-white relative overflow-hidden">
        {!ElectronService.isElectron() && (
          <div className="absolute top-4 right-4 bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
            Web Demo Version
          </div>
        )}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              {ElectronService.isElectron() 
                ? "Get Started with Techy BulkMailer Pro" 
                : "Techy BulkMailer Pro - Web Demo"
              }
            </h2>
            <p className="text-blue-100 mb-4">
              {ElectronService.isElectron()
                ? "Set up your email campaigns in just a few steps"
                : "Explore the interface - Download desktop app for full functionality"
              }
            </p>
            <div className="flex space-x-4">
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>{ElectronService.isElectron() ? "Create Campaign" : "Demo Campaign"}</span>
              </button>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-400 transition-colors flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>{ElectronService.isElectron() ? "Add Gmail Account" : "Demo Account"}</span>
              </button>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <BarChart3 className="h-16 w-16 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Setup Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Gmail Accounts</h3>
              <p className="text-sm text-gray-600">Connect your Gmail accounts</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">Add and configure Gmail accounts for sending emails</p>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Setup Accounts
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Contact Lists</h3>
              <p className="text-sm text-gray-600">Import your contacts</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">Upload CSV files or add contacts manually</p>
          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
            Import Contacts
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Activity className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Email Templates</h3>
              <p className="text-sm text-gray-600">Create your templates</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">Design email templates with randomization</p>
          <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Create Template
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Health */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">System Status</h3>
          <div className="space-y-4">
            {systemHealth.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">{item.service}</span>
                </div>
                <span className="text-sm text-green-600 font-medium">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <span className="text-sm font-medium text-green-800">All systems operational</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
              <div className="p-2 bg-blue-100 rounded">
                <Plus className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">New Campaign</p>
                <p className="text-sm text-gray-500">Create email campaign</p>
              </div>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
              <div className="p-2 bg-green-100 rounded">
                <Users className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Import Contacts</p>
                <p className="text-sm text-gray-500">Upload CSV file</p>
              </div>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
              <div className="p-2 bg-purple-100 rounded">
                <Mail className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Add Template</p>
                <p className="text-sm text-gray-500">Design email template</p>
              </div>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
              <div className="p-2 bg-orange-100 rounded">
                <Settings className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Settings</p>
                <p className="text-sm text-gray-500">Configure app</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Getting Started Guide */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Getting Started Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              step: 1,
              title: "Add Gmail Accounts",
              description: "Connect your Gmail accounts for sending emails",
              icon: Mail,
              color: "blue"
            },
            {
              step: 2,
              title: "Import Contacts",
              description: "Upload your contact lists via CSV",
              icon: Users,
              color: "green"
            },
            {
              step: 3,
              title: "Create Templates",
              description: "Design email templates with randomization",
              icon: Activity,
              color: "purple"
            },
            {
              step: 4,
              title: "Launch Campaign",
              description: "Start your automated email campaign",
              icon: Zap,
              color: "orange"
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="text-center p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                <div className={`w-12 h-12 mx-auto mb-3 bg-${item.color}-100 rounded-full flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 text-${item.color}-600`} />
                </div>
                <div className={`w-6 h-6 mx-auto mb-2 bg-${item.color}-600 text-white rounded-full flex items-center justify-center text-sm font-bold`}>
                  {item.step}
                </div>
                <h4 className="font-medium text-gray-900 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;