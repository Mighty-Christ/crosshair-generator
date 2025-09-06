# Crosshair Generator

A modern, mobile-friendly web application for creating and customizing crosshair designs with export functionality.

## 🎯 Features

### Core Functionality
- **5 Crosshair Shapes**: Plus cross (+), X diagonal, Circle, Square, and Dot
- **Real-time Preview**: See changes instantly as you customize
- **PNG Export**: Download high-quality transparent PNG images
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Customization Options
- **Shape Selection**: Choose from 5 different crosshair shapes
- **Color Picker**: Visual color picker with hex code input
- **Size Control**: Adjustable size from 5px to 100px
- **Thickness Control**: Adjustable thickness from 1px to 10px

### Advanced Features
- **Settings Persistence**: Automatically saves your preferences using localStorage
- **Reset to Defaults**: One-click reset to default settings
- **Settings Export**: Download your settings as a JSON file
- **Input Validation**: Ensures all inputs are within valid ranges
- **Accessibility**: Full ARIA support and keyboard navigation

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start customizing your crosshair!

### File Structure
```
crosshair-generator/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # Application logic and functionality
├── .eslintrc.json      # JavaScript linting configuration
├── .stylelintrc.json   # CSS linting configuration
└── README.md           # This file
```

## 🎨 Usage

### Basic Usage
1. **Select Shape**: Click on one of the 5 shape buttons (Cross, X, Circle, Square, Dot)
2. **Choose Color**: Use the color picker or enter a hex code (e.g., #FF0000)
3. **Adjust Size**: Use the size slider to change crosshair dimensions
4. **Set Thickness**: Use the thickness slider to adjust line thickness
5. **Export**: Click "Export PNG" to download your crosshair

### Advanced Features
- **Settings Persistence**: Your settings are automatically saved and restored when you reload the page
- **Reset**: Click "Reset" to restore default settings
- **Export Settings**: Click "Download Settings" to save your configuration as a JSON file

### Keyboard Navigation
- Use Tab to navigate between controls
- Use Enter or Space to activate buttons
- Use arrow keys to adjust slider values
- All controls are fully accessible via keyboard

## 🛠️ Technical Details

### Architecture
- **Modular JavaScript**: Object-oriented design with the `CrosshairGenerator` class
- **CSS Variables**: Consistent theming and easy customization
- **Canvas API**: High-quality PNG export functionality
- **LocalStorage**: Persistent settings storage

### Browser Support
- **Desktop**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **Mobile**: iOS Safari 12+, Chrome Mobile 60+, Samsung Internet 8+
- **Features**: HTML5 Canvas, CSS Grid, Flexbox, CSS Variables

### Performance
- **Lightweight**: No external dependencies
- **Fast Rendering**: Optimized canvas operations
- **Responsive**: Smooth animations and transitions
- **Memory Efficient**: Proper cleanup of temporary objects

## 🎨 Customization

### CSS Variables
The application uses CSS custom properties for easy theming:

```css
:root {
    --primary-bg: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
    --text-primary: #ffffff;
    --btn-primary: linear-gradient(135deg, #4CAF50, #45a049);
    /* ... more variables */
}
```

### Adding New Shapes
To add a new crosshair shape:

1. Add the shape button to `index.html`
2. Add the shape case to the `renderCrosshairShape()` method in `script.js`
3. Add the canvas drawing method for the new shape
4. Update the export functionality

### Styling Modifications
- Modify CSS variables in `:root` for global changes
- Update component-specific styles in their respective sections
- Use the provided media queries for responsive adjustments

## 🔧 Development

### Code Quality
- **ESLint**: JavaScript linting with strict rules
- **Stylelint**: CSS linting for consistent styling
- **Comments**: Comprehensive JSDoc comments for all methods
- **Validation**: Input validation and error handling

### Running Linters
```bash
# Install dependencies (if using npm)
npm install eslint stylelint stylelint-config-standard

# Run ESLint
npx eslint script.js

# Run Stylelint
npx stylelint style.css
```

### Contributing
1. Follow the existing code style and patterns
2. Add appropriate comments for new functionality
3. Ensure all inputs are validated
4. Test on multiple devices and browsers
5. Update documentation as needed

## 📱 Mobile Experience

### Touch Optimization
- **Large Touch Targets**: All buttons are at least 44px for easy tapping
- **Smooth Animations**: Optimized for mobile performance
- **Responsive Layout**: Adapts to different screen sizes
- **Touch Feedback**: Visual feedback for all interactions

### Performance
- **Fast Loading**: Minimal dependencies and optimized code
- **Smooth Scrolling**: Hardware-accelerated animations
- **Battery Efficient**: Optimized rendering and event handling

## 🎯 Use Cases

### Gaming
- **FPS Games**: Create custom crosshairs for competitive gaming
- **Streaming**: Generate crosshairs for streaming overlays
- **Content Creation**: Design crosshairs for gaming content

### Design
- **UI/UX**: Use as design elements in interfaces
- **Presentations**: Add visual elements to presentations
- **Prototyping**: Quick crosshair mockups for design projects

## 🐛 Troubleshooting

### Common Issues
1. **Export Not Working**: Ensure your browser supports the Canvas API
2. **Settings Not Saving**: Check if localStorage is enabled in your browser
3. **Layout Issues**: Clear browser cache and reload the page
4. **Color Picker Issues**: Try entering hex codes manually

### Browser Compatibility
- **Internet Explorer**: Not supported (use modern browsers)
- **Older Mobile Browsers**: May have limited Canvas support
- **Privacy Mode**: localStorage may not work in private browsing

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the browser compatibility requirements
3. Open an issue on the project repository

---

**Made with ❤️ for the gaming and design community**
