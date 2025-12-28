# 🎨 Asset Preparation Guide

## Quick Asset Checklist

### ✅ You Already Have:
- `assets/icon.png` (1024x1024px) - Can be used
- `assets/adaptive-icon.png` - For Android adaptive icons
- `assets/splash.png` - Splash screen

### 📝 You Need to Create:

1. **Play Store Icon (512x512px)**
   - Can resize from existing `icon.png`
   - Use online tool: https://www.iloveimg.com/resize-image
   - Or use ImageMagick: `convert assets/icon.png -resize 512x512 assets/play-store-icon.png`

2. **Feature Graphic (1024x500px)**
   - Design with app name and tagline
   - Use Canva template: https://www.canva.com/templates/EAE8WqJqJqY-google-play-feature-graphic/
   - Or create simple design with:
     - App name: "Letter From God"
     - Tagline: "Your Daily Spiritual Companion"
     - Background color: #8B7355 (brown theme)

3. **Screenshots (2-8 images)**
   - Take from running app
   - Recommended sizes:
     - Phone: 1080x1920px (portrait)
     - Or: 1920x1080px (landscape)
   - Add device frames (optional): https://www.appstorescreenshot.com/

## Screenshot Recommendations

Take screenshots of:
1. Home screen with daily verse
2. Letter From God screen
3. Gratitude Journal (with entries)
4. Faith Commitments screen
5. Affirmations category screen
6. Single affirmation display
7. Favorites screen

## Tools for Asset Creation

### Free Tools:
- **Canva**: https://www.canva.com (templates available)
- **Figma**: https://www.figma.com (design tool)
- **GIMP**: https://www.gimp.org (image editor)
- **Online Resizers**: https://www.iloveimg.com/resize-image

### Paid Tools:
- Adobe Photoshop
- Adobe Illustrator
- Sketch

## Quick Start

1. **Resize Icon:**
   ```bash
   # Using ImageMagick (if installed)
   convert assets/icon.png -resize 512x512 assets/play-store-icon.png
   ```

2. **Create Feature Graphic:**
   - Use Canva with Google Play template
   - Or create 1024x500px image with text overlay

3. **Take Screenshots:**
   - Run app: `npm start`
   - Use device/emulator screenshot feature
   - Crop and resize to 1080x1920px

