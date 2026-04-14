const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const isDev = process.env.ELECTRON_IS_DEV === '1';
const puppeteer = require('puppeteer');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'assets/icon.png'),
    titleBarStyle: 'default',
    show: false
  });

  // Load the app
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, 'dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// HTML Converter Class
class HTMLConverter {
  constructor() {
    this.browser = null;
  }

  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    }
  }

  async convertHTML(html, options) {
    await this.initialize();
    
    const page = await this.browser.newPage();
    
    try {
      // Set viewport if specified
      if (options.width && options.height) {
        await page.setViewport({
          width: options.width,
          height: options.height
        });
      }

      // Set content
      await page.setContent(html, { waitUntil: 'networkidle0' });

      let buffer;

      switch (options.format) {
        case 'pdf':
          buffer = await page.pdf({
            format: options.pageSize || 'A4',
            printBackground: true,
            margin: {
              top: '20px',
              right: '20px',
              bottom: '20px',
              left: '20px'
            }
          });
          break;

        case 'png':
          buffer = await page.screenshot({
            type: 'png',
            fullPage: true,
            quality: options.quality || 90
          });
          break;

        case 'jpeg':
          buffer = await page.screenshot({
            type: 'jpeg',
            fullPage: true,
            quality: options.quality || 90
          });
          break;

        default:
          // For other formats, we'll use PNG as base and convert if needed
          buffer = await page.screenshot({
            type: 'png',
            fullPage: true,
            quality: options.quality || 90
          });
          break;
      }

      return buffer;
    } finally {
      await page.close();
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}

// Gmail Automation Functions
class GmailAutomator {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  async initialize() {
    this.browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
      args: [
        '--start-maximized',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    });
    this.page = await this.browser.newPage();
  }

  async loginToGmail(email, password) {
    try {
      await this.page.goto('https://accounts.google.com/signin', { waitUntil: 'networkidle2' });
      
      // Enter email
      await this.page.waitForSelector('#identifierId', { timeout: 10000 });
      await this.page.type('#identifierId', email, { delay: 100 });
      await this.page.click('#identifierNext');
      
      // Wait for password field
      await this.page.waitForSelector('input[name="password"]', { timeout: 10000 });
      await this.page.type('input[name="password"]', password, { delay: 100 });
      await this.page.click('#passwordNext');
      
      // Wait for Gmail to load
      await this.page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 30000 });
      
      // Navigate to Gmail if not already there
      if (!this.page.url().includes('mail.google.com')) {
        await this.page.goto('https://mail.google.com', { waitUntil: 'networkidle2' });
      }
      
      return { success: true, message: 'Login successful' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async composeAndSendEmail(recipient, subject, body, attachments = []) {
    try {
      // Click compose button
      await this.page.waitForSelector('[data-tooltip="Compose"]', { timeout: 10000 });
      await this.page.click('[data-tooltip="Compose"]');
      
      // Wait for compose window
      await this.page.waitForSelector('[name="to"]', { timeout: 5000 });
      
      // Fill recipient
      await this.page.type('[name="to"]', recipient, { delay: 50 });
      
      // Fill subject
      await this.page.type('[name="subjectbox"]', subject, { delay: 50 });
      
      // Fill body
      const bodySelector = '[contenteditable="true"][aria-label*="Message body"]';
      await this.page.waitForSelector(bodySelector, { timeout: 5000 });
      await this.page.click(bodySelector);
      await this.page.type(bodySelector, body, { delay: 30 });
      
      // Handle attachments if any
      if (attachments.length > 0) {
        for (const attachment of attachments) {
          await this.addAttachment(attachment);
        }
      }
      
      // Send email
      await this.page.click('[data-tooltip="Send ⌘⏎"]');
      
      // Wait for send confirmation
      await this.page.waitForSelector('[data-tooltip="Message sent"]', { timeout: 10000 });
      
      return { success: true, message: 'Email sent successfully' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async addAttachment(filePath) {
    try {
      // Click attach files button
      await this.page.click('[data-tooltip="Attach files"]');
      
      // Handle file upload
      const fileInput = await this.page.$('input[type="file"]');
      await fileInput.uploadFile(filePath);
      
      // Wait for upload to complete
      await this.page.waitForFunction(
        () => !document.querySelector('[aria-label*="Uploading"]'),
        { timeout: 30000 }
      );
      
      return true;
    } catch (error) {
      console.error('Attachment error:', error);
      return false;
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

const gmailAutomator = new GmailAutomator();
const htmlConverter = new HTMLConverter();

// IPC Handlers
ipcMain.handle('gmail-login', async (event, { email, password }) => {
  try {
    await gmailAutomator.initialize();
    const result = await gmailAutomator.loginToGmail(email, password);
    return result;
  } catch (error) {
    return { success: false, message: error.message };
  }
});

ipcMain.handle('gmail-send-email', async (event, { recipient, subject, body, attachments }) => {
  try {
    const result = await gmailAutomator.composeAndSendEmail(recipient, subject, body, attachments);
    return result;
  } catch (error) {
    return { success: false, message: error.message };
  }
});

ipcMain.handle('gmail-close', async () => {
  try {
    await gmailAutomator.close();
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
});

ipcMain.handle('html-convert', async (event, { html, options }) => {
  try {
    const buffer = await htmlConverter.convertHTML(html, options);
    return { success: true, buffer: buffer.toString('base64') };
  } catch (error) {
    return { success: false, message: error.message };
  }
});

ipcMain.handle('html-converter-close', async () => {
  try {
    await htmlConverter.close();
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
});
ipcMain.handle('show-save-dialog', async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    filters: [
      { name: 'PDF Files', extensions: ['pdf'] },
      { name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'bmp', 'gif', 'tiff'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  return result;
});

ipcMain.handle('show-open-dialog', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'All Files', extensions: ['*'] },
      { name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'bmp', 'gif', 'tiff'] },
      { name: 'Documents', extensions: ['pdf', 'doc', 'docx', 'txt'] }
    ]
  });
  return result;
});