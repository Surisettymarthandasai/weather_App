# 📂 Folder Structure Guide

## Overview

The project is now organized into a clean, professional folder structure that separates concerns and makes the codebase easier to maintain.

## Directory Structure

```
weather website/
│
├── 📄 index.html              # Main HTML file
├── 📄 README.md               # Project documentation
├── 📄 .gitignore             # Git ignore rules
│
├── 📁 assets/                 # Static assets
│   └── 📁 images/
│       └── 🖼️ img.jpg        # Earth texture (2.5 MB)
│
├── 📁 css/                    # Stylesheets
│   └── 📄 styles.css         # Main CSS (10 KB)
│
├── 📁 js/                     # JavaScript files
│   ├── 📄 script.js          # Main app logic (21 KB)
│   └── 📄 config.template.js # Config template
│
└── 📁 docs/                   # Documentation
    └── 📄 SECURITY.md        # Security guidelines
```

## File Paths

### In HTML (index.html)
- CSS: `href="css/styles.css"`
- JavaScript: `src="js/script.js"`

### In JavaScript (js/script.js)
- Earth texture: `'assets/images/img.jpg'`

### In README
- Security doc: `[SECURITY.md](docs/SECURITY.md)`

## Benefits of This Structure

✅ **Organized** - Easy to find files by type
✅ **Scalable** - Easy to add more files in the future
✅ **Professional** - Industry-standard folder structure
✅ **Maintainable** - Clear separation of concerns
✅ **Git-friendly** - Easy to manage in version control

## Adding New Files

### New Images
Place in: `assets/images/`

### New Stylesheets
Place in: `css/`

### New Scripts
Place in: `js/`

### New Documentation
Place in: `docs/`

## Notes

- Keep `index.html` in the root for easy browser access
- All paths are relative to the root directory
- The structure follows web development best practices
