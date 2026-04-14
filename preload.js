const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Gmail automation
  gmailLogin: (credentials) => ipcRenderer.invoke('gmail-login', credentials),
  gmailSendEmail: (emailData) => ipcRenderer.invoke('gmail-send-email', emailData),
  gmailClose: () => ipcRenderer.invoke('gmail-close'),
  
  // HTML conversion
  htmlConvert: (data) => ipcRenderer.invoke('html-convert', data),
  htmlConverterClose: () => ipcRenderer.invoke('html-converter-close'),
  
  // File dialogs
  showSaveDialog: () => ipcRenderer.invoke('show-save-dialog'),
  showOpenDialog: () => ipcRenderer.invoke('show-open-dialog'),
  
  // Platform info
  platform: process.platform,
  isElectron: true
});