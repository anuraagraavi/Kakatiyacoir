# Starting the Development Server

## Quick Start

Due to PowerShell execution policy restrictions, use one of these methods:

### Method 1: Use the Batch File (Recommended)
Double-click `start-server.bat` in Windows Explorer

### Method 2: Use Command Prompt
1. Open Command Prompt (not PowerShell)
2. Navigate to the project folder:
   ```
   cd "C:\Users\anura\Downloads\kakatiya-coir-industries (1)"
   ```
3. Run:
   ```
   npm run dev
   ```

### Method 3: Use Git Bash or WSL
If you have Git Bash or WSL installed:
```bash
npm run dev
```

## Server URL
Once started, the server will be available at:
- **http://localhost:3000**

## Troubleshooting

If you get Error -102:
- The server is not running
- Make sure no other application is using port 3000
- Check that Node.js is installed: `node --version`
- Check that dependencies are installed: `npm install`

## Environment Variables (Optional)
The app can work without a GEMINI_API_KEY (it uses fallback images), but if you want AI-generated images, create a `.env.local` file:
```
GEMINI_API_KEY=your_api_key_here
```



