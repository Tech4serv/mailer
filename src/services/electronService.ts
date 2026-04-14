// Service to handle Electron-specific functionality
declare global {
  interface Window {
    electronAPI?: {
      gmailLogin: (credentials: { email: string; password: string }) => Promise<{ success: boolean; message: string }>;
      gmailSendEmail: (emailData: { recipient: string; subject: string; body: string; attachments?: string[] }) => Promise<{ success: boolean; message: string }>;
      gmailClose: () => Promise<{ success: boolean }>;
      htmlConvert: (data: { html: string; options: any }) => Promise<{ success: boolean; buffer?: string; message?: string }>;
      htmlConverterClose: () => Promise<{ success: boolean }>;
      showSaveDialog: () => Promise<{ canceled: boolean; filePath?: string }>;
      showOpenDialog: () => Promise<{ canceled: boolean; filePaths: string[] }>;
      platform: string;
      isElectron: boolean;
    };
  }
}

export class ElectronService {
  static isElectron(): boolean {
    return typeof window !== 'undefined' && window.electronAPI?.isElectron || false;
  }

  static async loginToGmail(email: string, password: string): Promise<{ success: boolean; message: string }> {
    if (!this.isElectron()) {
      return { success: false, message: 'Gmail automation requires the desktop application. This is a web demo version.' };
    }
    
    return window.electronAPI!.gmailLogin({ email, password });
  }

  static async sendEmail(recipient: string, subject: string, body: string, attachments: string[] = []): Promise<{ success: boolean; message: string }> {
    if (!this.isElectron()) {
      return { success: false, message: 'Email sending requires the desktop application. This is a web demo version.' };
    }
    
    return window.electronAPI!.gmailSendEmail({ recipient, subject, body, attachments });
  }

  static async closeGmail(): Promise<{ success: boolean }> {
    if (!this.isElectron()) {
      return { success: true }; // No-op for web version
    }
    
    return window.electronAPI!.gmailClose();
  }

  static async convertHTML(html: string, options: any): Promise<{ success: boolean; buffer?: Buffer; message?: string }> {
    if (!this.isElectron()) {
      return { success: false, message: 'File conversion requires the desktop application. This is a web demo version.' };
    }
    
    const result = await window.electronAPI!.htmlConvert({ html, options });
    
    if (result.success && result.buffer) {
      // Convert base64 string back to Buffer
      const buffer = Buffer.from(result.buffer, 'base64');
      return { success: true, buffer };
    }
    
    return { success: result.success, message: result.message };
  }

  static async closeHtmlConverter(): Promise<{ success: boolean }> {
    if (!this.isElectron()) {
      return { success: false };
    }
    
    return window.electronAPI!.htmlConverterClose();
  }
  static async showSaveDialog(): Promise<{ canceled: boolean; filePath?: string }> {
    if (!this.isElectron()) {
      // For web version, simulate file save
      return { canceled: false, filePath: 'simulated-save-path.pdf' };
    }
    
    return window.electronAPI!.showSaveDialog();
  }

  static async showOpenDialog(): Promise<{ canceled: boolean; filePaths: string[] }> {
    if (!this.isElectron()) {
      // For web version, simulate file selection
      return { canceled: false, filePaths: ['simulated-file.csv'] };
    }
    
    return window.electronAPI!.showOpenDialog();
  }

  static getPlatform(): string {
    return typeof window !== 'undefined' && window.electronAPI?.platform || 'web';
  }
}