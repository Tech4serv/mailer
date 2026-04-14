# Techy BulkMailer Pro

Professional Email Marketing Platform with Gmail automation, template management, and bulk email capabilities.

## Features

- 🚀 **Gmail Automation** - Web automation, SMTP, and API support
- 📧 **Email Templates** - Advanced randomization and personalization
- 👥 **Contact Management** - CSV import and contact organization
- 📊 **Campaign Management** - Bulk email campaigns with tracking
- 🔄 **HTML Conversion** - Convert HTML to PDF, images, and more
- ⚙️ **Professional Settings** - Comprehensive configuration options

## Development

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
npm install
```

### Development Mode
```bash
# Run web version
npm run dev

# Run Electron app in development
npm run electron
```

### Building

#### Web Version
```bash
npm run build
```

#### Desktop Application

##### Windows (.exe)
```bash
npm run dist-win
```

##### All Platforms
```bash
npm run dist-all
```

##### Development Build
```bash
npm run electron-pack
```

## Built Executables

After running the build commands, you'll find the executables in the `dist-electron` directory:

- **Windows**: `Techy BulkMailer Pro Setup.exe` (installer) and `Techy BulkMailer Pro.exe` (portable)
- **macOS**: `Techy BulkMailer Pro.dmg`
- **Linux**: `Techy BulkMailer Pro.AppImage`

## Usage

1. **Login**: Use `admin` / `password` for demo access
2. **Setup Gmail Accounts**: Add your Gmail accounts with preferred service type
3. **Import Contacts**: Upload CSV files or add contacts manually
4. **Create Templates**: Design email templates with randomization placeholders
5. **Launch Campaigns**: Start automated email campaigns

## Gmail Service Options

- **Web Automation**: Browser automation (recommended for bulk sending)
- **SMTP**: Direct SMTP connection (500 emails/day limit)
- **API**: Gmail API with OAuth2 (most secure)

## Randomization Placeholders

- `$random_name` - Full US names
- `$random_address` - Complete US addresses  
- `$invoice_no` - Invoice numbers (e.g., HHD38131)
- `$product_no` - Product numbers
- `$uuid` / `$short_uuid` - Unique identifiers
- And many more...

## Security

- Local data storage
- Encrypted credentials
- Session management
- Secure Gmail authentication

## License

Proprietary - All rights reserved

## Support

For support and questions, contact: support@techybulkmailer.com