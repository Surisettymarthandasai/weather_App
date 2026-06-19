# 🔧 Troubleshooting Guide

## CORS Error - Image Not Loading

### Problem
When opening `index.html` directly in the browser, you see this error:
```
Access to image at 'file:///.../img.jpg' has been blocked by CORS policy
```

The globe appears black/empty because the Earth texture can't load.

### Why This Happens
Browsers block loading local files (images, fonts, etc.) when opening HTML files directly using the `file://` protocol for security reasons.

### ✅ Solutions

#### **Solution 1: Use a Local Web Server (Recommended)**

**Option A - Python (if installed):**
```bash
# Python 3
cd "e:\projects\weather website"
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open: `http://localhost:8000`

**Option B - Node.js (if installed):**
```bash
# Install http-server globally
npm install -g http-server

# Run in project directory
cd "e:\projects\weather website"
http-server -p 8000
```
Then open: `http://localhost:8000`

**Option C - VS Code Live Server:**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

**Option D - PHP (if installed):**
```bash
cd "e:\projects\weather website"
php -S localhost:8000
```
Then open: `http://localhost:8000`

#### **Solution 2: Use Chrome with Disabled Security (Not Recommended)**

**Windows:**
```bash
"C:\Program Files\Google\Chrome\Application\chrome.exe" --allow-file-access-from-files --disable-web-security --user-data-dir="C:\temp\chrome"
```

⚠️ **Warning:** Only use this for testing. Don't browse the web with these flags!

#### **Solution 3: Convert Image to Base64 (Quick Fix)**

If you just want to test quickly, I can convert the image to base64 and embed it directly in the code. This will make the file larger but eliminates the CORS issue.

---

## Other Common Issues

### Globe Not Appearing
1. **Check Console** - Press F12 and look for errors
2. **Three.js Failed** - Check internet connection (Three.js loads from CDN)
3. **Wrong Paths** - Verify file structure matches documentation

### Particles Not Showing
- Particles only appear for rain/snow weather
- Try searching: "London", "Seattle", "Reykjavik"

### Weather Data Not Loading
1. **API Key Issue** - Check if API key is valid
2. **Network Error** - Check internet connection
3. **Rate Limit** - Free API has 1,000 calls/day limit

### Theme Toggle Not Working
- Clear browser cache (Ctrl+Shift+Delete)
- Check localStorage is enabled in browser

---

## Recommended Setup

For the best development experience:

1. **Use a local web server** (Solution 1)
2. **Use VS Code** with Live Server extension
3. **Keep DevTools open** (F12) to catch errors early

---

## Need More Help?

Check the console (F12) for specific error messages and refer to:
- [README.md](../README.md) - Full documentation
- [SECURITY.md](SECURITY.md) - API key setup
- [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) - File organization
