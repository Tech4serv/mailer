import React from 'react';
import { Chrome, Code, Shield, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

const AutomationInstructions: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Gmail Web Automation Guide</h2>
        <p className="text-gray-600">Complete setup instructions for automated Gmail web interface control</p>
      </div>

      {/* Warning Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-red-900 mb-2">Important Limitations</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• Web browsers cannot directly control Gmail.com due to CORS and security policies</li>
              <li>• This requires a separate desktop application or browser extension</li>
              <li>• Gmail may detect and block automated behavior</li>
              <li>• Use at your own risk - may violate Gmail's Terms of Service</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Technical Solutions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Code className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Desktop Application</h3>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p>Build a desktop app using:</p>
            <ul className="space-y-1 ml-4">
              <li>• Electron + Puppeteer</li>
              <li>• Python + Selenium</li>
              <li>• C# + Selenium WebDriver</li>
              <li>• Java + Selenium</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Chrome className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Browser Extension</h3>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p>Create a Chrome extension with:</p>
            <ul className="space-y-1 ml-4">
              <li>• Content scripts for Gmail DOM</li>
              <li>• Background service worker</li>
              <li>• Host permissions for Gmail</li>
              <li>• Message passing API</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Implementation Steps */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Implementation Steps</h3>
        <div className="space-y-4">
          {[
            {
              step: 1,
              title: "Setup Automation Environment",
              description: "Install Selenium WebDriver or Puppeteer with Chrome browser"
            },
            {
              step: 2,
              title: "Create Gmail Login Function",
              description: "Automate navigation to gmail.com and login with stored credentials"
            },
            {
              step: 3,
              title: "Implement Email Composition",
              description: "Find compose button, fill recipient, subject, and body fields"
            },
            {
              step: 4,
              title: "Handle Attachments",
              description: "Upload converted files (PDF, images) using file input automation"
            },
            {
              step: 5,
              title: "Send and Monitor",
              description: "Click send button, wait for confirmation, handle errors"
            },
            {
              step: 6,
              title: "Account Rotation",
              description: "Switch between Gmail accounts to distribute sending load"
            }
          ].map((item) => (
            <div key={item.step} className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                {item.step}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Code Example */}
      <div className="bg-gray-900 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">Example: Puppeteer Implementation</h3>
        <pre className="text-sm text-gray-300 overflow-x-auto">
{`const puppeteer = require('puppeteer');

async function sendGmailAutomated(account, recipient, subject, body) {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  
  // Navigate to Gmail
  await page.goto('https://gmail.com');
  
  // Login process
  await page.type('#identifierId', account.email);
  await page.click('#identifierNext');
  await page.waitForSelector('#password');
  await page.type('#password', account.password);
  await page.click('#passwordNext');
  
  // Wait for Gmail to load
  await page.waitForSelector('[data-tooltip="Compose"]');
  
  // Click compose
  await page.click('[data-tooltip="Compose"]');
  
  // Fill email details
  await page.type('[name="to"]', recipient);
  await page.type('[name="subjectbox"]', subject);
  await page.type('[contenteditable="true"]', body);
  
  // Send email
  await page.click('[data-tooltip="Send"]');
  
  await browser.close();
}`}
        </pre>
      </div>

      {/* Security Best Practices */}
      <div className="bg-yellow-50 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <Shield className="h-6 w-6 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-900 mb-3">Security Best Practices</h3>
            <ul className="space-y-2 text-sm text-yellow-800">
              <li>• Use App Passwords instead of regular Gmail passwords</li>
              <li>• Enable 2-Factor Authentication on all Gmail accounts</li>
              <li>• Implement rate limiting to avoid triggering spam detection</li>
              <li>• Use residential IP addresses, avoid VPNs/proxies</li>
              <li>• Monitor for CAPTCHA challenges and account restrictions</li>
              <li>• Keep automation patterns human-like with random delays</li>
              <li>• Store credentials securely with encryption</li>
              <li>• Regularly rotate accounts and monitor deliverability</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationInstructions;