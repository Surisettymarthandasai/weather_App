# 🔒 Security Notice

## API Key Security

This project contains an OpenWeatherMap API key in `script.js`. 

### ⚠️ Important Security Information

**Current Status:**
- The API key in this project is for **demonstration purposes only**
- It has limited daily requests (1,000 calls/day shared among all users)
- **DO NOT use this key in production**

### 🛡️ Recommended Actions

#### For Personal Use:
1. Get your own free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Replace the key in `script.js` (line 12)
3. Keep your key private

#### For Public Projects (GitHub, etc.):
1. **Never commit API keys to public repositories**
2. Use the provided `config.template.js` as a guide
3. Create a `config.js` file (already in `.gitignore`)
4. Import your key from `config.js` instead of hardcoding it

#### Best Practices:
- ✅ Use environment variables for API keys
- ✅ Add sensitive files to `.gitignore`
- ✅ Use a backend proxy to hide API keys from client-side code
- ✅ Implement rate limiting
- ✅ Monitor API usage regularly
- ❌ Never hardcode API keys in public repositories
- ❌ Never share API keys in screenshots or documentation

### 🔄 Migration Steps

If you want to properly secure the API key:

1. **Create a config file:**
   ```bash
   cp config.template.js config.js
   ```

2. **Add your API key to config.js:**
   ```javascript
   const config = {
       apiKey: 'your_actual_api_key_here'
   };
   ```

3. **Update script.js to import from config:**
   ```javascript
   // At the top of script.js
   import { config } from './config.js';
   const apiKey = config.apiKey;
   ```

4. **Verify .gitignore includes config.js**

### 📊 Current Exposure Level

- **Risk Level:** Low (demo key with limited quota)
- **Recommendation:** Replace with your own key
- **Action Required:** Yes, if deploying publicly

---

**Remember:** Security is important! Always protect your API keys and sensitive data.
