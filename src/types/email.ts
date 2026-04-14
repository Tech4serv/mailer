export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  subjectVariations: string[];
  bodyVariations: string[];
  attachmentTemplates: AttachmentTemplate[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AttachmentTemplate {
  id: string;
  name: string;
  type: 'html' | 'text' | 'url';
  content: string;
  outputFormats: AttachmentFormat[];
}

export interface AttachmentFormat {
  format: 'pdf' | 'png' | 'jpeg' | 'bmp' | 'heic' | 'gif' | 'tiff';
  quality?: number;
  width?: number;
  height?: number;
}

export interface Contact {
  id: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  company?: string;
  tags: string[];
  customFields: Record<string, string>;
}

export interface GmailAccount {
  id: string;
  email: string;
  name: string;
  service?: 'web-automation' | 'smtp' | 'api';
  password: string;
  appPassword?: string;
  apiKey?: string;
  isActive: boolean;
  dailyLimit: number;
  sentToday: number;
  lastUsed: Date;
  status: 'connected' | 'disconnected' | 'error';
}

export interface EmailCampaign {
  id: string;
  name: string;
  template: EmailTemplate;
  contacts: Contact[];
  gmailAccounts: GmailAccount[];
  settings: CampaignSettings;
  status: 'draft' | 'scheduled' | 'sending' | 'completed' | 'paused';
  progress: {
    total: number;
    sent: number;
    failed: number;
    opened: number;
    clicked: number;
  };
  createdAt: Date;
  scheduledAt?: Date;
}

export interface CampaignSettings {
  delayBetweenEmails: number; // seconds
  randomizeDelay: boolean;
  randomizeSubject: boolean;
  randomizeBody: boolean;
  randomizeAttachments: boolean;
  sendingHours: {
    start: string;
    end: string;
  };
  maxEmailsPerAccount: number;
}