# 🌍 Weather Globe App

A stunning, interactive weather application featuring a 3D rotating globe, real-time weather data, and beautiful visual effects.

![Weather Globe](https://img.shields.io/badge/Status-Active-success)
![Three.js](https://img.shields.io/badge/Three.js-r128-blue)
![API](https://img.shields.io/badge/API-OpenWeatherMap-orange)

> ⚠️ **Security Notice:** This project contains a demo API key. For production use, please read [SECURITY.md](docs/SECURITY.md) for important information about securing your API keys.

## ✨ Features

### 🌐 **Google Earth-Style Globe**
- Smooth 3D rotating Earth visualization
- Animated camera transitions (zoom out → rotate → zoom in)
- 2-second smooth animations with easing functions

### 🌧️ **Dynamic Particle Effects**
- Real-time rain particles for rainy weather
- Gentle snowflakes for snowy conditions
- Physics-based particle system with 100-200 particles

### 🎨 **Weather-Based Backgrounds**
- Backgrounds change dynamically based on weather conditions
- Variations: Sunny, Rainy, Cloudy, Snowy, Thunderstorm, Clear Night
- Smooth gradient transitions

### 📊 **5-Day Forecast**
- Extended weather forecast with daily predictions
- Interactive cards with 3D hover effects
- Temperature, description, and humidity data

### 🔄 **City Comparison**
- Compare weather between two cities side-by-side
- Visual highlighting of warmer location
- Real-time temperature differences

### 🔍 **Smart Autocomplete**
- Instant city suggestions as you type
- 20+ popular cities worldwide
- Click to search instantly

### 🌓 **Dark/Light Theme**
- Toggle between dark and light modes
- Persistent theme preference (localStorage)
- Smooth transitions with rotating button animation

### ⚠️ **Weather Alerts**
- Automatic alerts for extreme conditions
- Heat warnings (>35°C), freeze warnings (<0°C)
- Thunderstorm and heavy rain alerts

### ✨ **Animated Weather Icons**
- Custom canvas-drawn weather icons
- Unique designs for each condition
- Smooth animations

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for API and Three.js CDN)
- JavaScript enabled

### Installation

1. **Clone or download** this repository
2. **Ensure the folder structure is intact:**
   ```
   weather website/
   ├── index.html
   ├── assets/images/img.jpg
   ├── css/styles.css
   └── js/script.js
   ```
3. **Open** `index.html` in your browser

### Quick Start

1. Open `index.html` in your browser
2. Wait for the 3D globe to load
3. Search for any city (e.g., "London", "Tokyo", "Paris")
4. Explore the features!

## 🎯 Usage

### Searching for Weather
1. Type a city name in the search bar
2. Click "Search" or press Enter
3. Watch the globe rotate to the location
4. View weather details on the right panel

### Comparing Cities
1. Search for your first city
2. Scroll to "Compare Cities" section
3. Enter a second city name
4. Click "Compare" to see side-by-side comparison

### Changing Theme
- Click the moon/sun icon in the header
- Theme preference is saved automatically

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with glassmorphism effects
- **JavaScript (ES6+)** - Functionality
- **Three.js (r128)** - 3D globe rendering
- **OpenWeatherMap API** - Weather data
- **Canvas API** - Particle effects and weather icons

## 📡 API Configuration

The app uses the OpenWeatherMap API for weather data.

### Getting Your Own API Key (Recommended)

**For security and rate limit reasons, you should use your own API key:**

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate your API key
4. Open `js/script.js` and replace the API key on line 12:
   ```javascript
   const apiKey = 'YOUR_API_KEY_HERE';
   ```

### Current Setup

The app includes a demo API key for testing purposes. **Note:**
- ⚠️ This key has limited daily requests (1,000 calls/day)
- ⚠️ It may stop working if quota is exceeded
- ⚠️ For production use, get your own key

### Best Practices

**If sharing this project publicly:**
- Never commit API keys to Git repositories
- Use environment variables or config files
- Add `config.js` to `.gitignore`
- Consider using a backend proxy for API calls

## 🎨 Design Features

### Glassmorphism UI
- Frosted glass effect on cards
- Backdrop blur (10px)
- Semi-transparent backgrounds
- Layered shadows for depth

### Responsive Design
- Works on desktop, tablet, and mobile
- Flexible grid layouts
- Touch-friendly buttons
- Adaptive font sizes

### Color Palette
- **Light Mode**: Purple gradient (#667eea → #764ba2)
- **Dark Mode**: Deep blue-gray (#1a1a2e → #16213e)
- **Dynamic**: Changes based on weather conditions

## 🧪 Testing

### Recommended Test Cities

**For Different Weather:**
- **Rainy**: London, Seattle, Mumbai
- **Sunny**: Dubai, Los Angeles, Cairo
- **Snowy**: Reykjavik, Moscow, Oslo
- **Hot**: Dubai, Phoenix, Delhi
- **Cold**: Reykjavik, Anchorage

### Troubleshooting

**Globe not showing?**
- Check browser console (F12) for errors
- Verify internet connection (Three.js loads from CDN)
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

**Particles not appearing?**
- Particles only show for rain/snow weather
- Try searching cities with active precipitation

**Console Errors?**
- Ensure all files are in the same directory
- Check that `img.jpg` exists
- Verify API key is valid

## 📁 File Structure

```
weather website/
│
├── index.html              # Main HTML file (root level)
├── README.md               # Project documentation
├── .gitignore             # Git ignore rules
│
├── assets/                 # Static assets
│   └── images/
│       └── img.jpg        # Earth texture for 3D globe
│
├── css/                    # Stylesheets
│   └── styles.css         # Main CSS file
│
├── js/                     # JavaScript files
│   ├── script.js          # Main application logic
│   └── config.template.js # API key configuration template
│
└── docs/                   # Documentation
    └── SECURITY.md        # Security guidelines
```

### File Descriptions

**Root Files:**
- `index.html` - Main entry point with HTML structure
- `README.md` - Complete project documentation
- `.gitignore` - Prevents committing sensitive files

**Assets:**
- `assets/images/img.jpg` - Earth texture for 3D globe visualization

**CSS:**
- `css/styles.css` - All styling including themes, animations, and responsive design

**JavaScript:**
- `js/script.js` - Complete application functionality
  - Globe initialization (Three.js)
  - Particle system
  - Weather API integration
  - Theme toggle, autocomplete, event handlers
- `js/config.template.js` - Template for secure API key configuration

**Documentation:**
- `docs/SECURITY.md` - Security best practices and API key guidelines

## 🔧 Customization

### Change Animation Speed
In `script.js`, modify the globe rotation duration:
```javascript
const duration = 2000; // Change to desired milliseconds
```

### Add More Cities to Autocomplete
In `script.js`, update the `popularCities` array:
```javascript
const popularCities = [
    'London', 'Paris', 'New York', 'Tokyo',
    'YourCity', // Add your cities here
];
```

### Modify Weather Alert Thresholds
In `script.js`, adjust temperature thresholds:
```javascript
if (temp > 35) { // Change heat threshold
if (temp < 0) {  // Change cold threshold
```

## 🌟 Features Breakdown

| Feature | Description | Status |
|---------|-------------|--------|
| 3D Globe | Rotating Earth with smooth animations | ✅ |
| Weather Data | Real-time weather from OpenWeatherMap | ✅ |
| Particle Effects | Rain and snow particles | ✅ |
| Dynamic Backgrounds | Weather-based color schemes | ✅ |
| 5-Day Forecast | Extended weather predictions | ✅ |
| City Comparison | Side-by-side weather comparison | ✅ |
| Autocomplete | Smart city search suggestions | ✅ |
| Theme Toggle | Dark/Light mode with persistence | ✅ |
| Weather Alerts | Extreme weather warnings | ✅ |
| Animated Icons | Custom weather icons | ✅ |

## 📝 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+
- ⚠️ Internet Explorer: Not supported

## 🚧 Known Limitations

- Requires internet connection for API and Three.js
- Free API tier limited to 1,000 calls/day
- Globe texture (`img.jpg`) must be present locally
- Particle effects may impact performance on older devices

## 🔮 Future Enhancements

- [ ] Hourly forecast
- [ ] Weather maps integration
- [ ] Favorite cities list
- [ ] Air quality index
- [ ] UV index and sunrise/sunset times
- [ ] Geolocation support
- [ ] Weather radar
- [ ] Historical weather data
- [ ] Multiple language support
- [ ] Offline mode with cached data

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- **Three.js** - 3D graphics library
- **OpenWeatherMap** - Weather data API
- Earth texture image for globe visualization

## 📞 Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all files are present
3. Ensure internet connection is active
4. Try hard refresh (Ctrl+Shift+R)

---

**Made with ❤️ using HTML, CSS, JavaScript, and Three.js**
