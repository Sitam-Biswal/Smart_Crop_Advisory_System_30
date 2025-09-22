# Smart Crop Advisory System

A comprehensive web-based agricultural advisory system designed specifically for small and marginal farmers in India. This system provides personalized crop recommendations, weather forecasts, market prices, pest & disease management, agricultural calendar, and expert consultation services.

## Features

### 🌾 Core Modules

1. **Crop Recommendation System**
   - Personalized crop suggestions based on soil type, location, season, and water source
   - Intelligent scoring algorithm for crop suitability
   - Detailed crop information with expected yields and advantages

2. **Weather Forecast**
   - 7-day weather forecast with farming-specific advice
   - Real-time weather conditions with humidity, wind speed, and rainfall data
   - Weather alerts and farming recommendations

3. **Market Prices**
   - Current market prices for various crops across different markets
   - Price trend analysis and highlights
   - Tips for better selling and market strategies

4. **Pest & Disease Management**
   - Interactive pest and disease identification system
   - Comprehensive treatment and prevention guides
   - Common problems database with detailed solutions

5. **Agricultural Calendar**
   - Season-wise crop planning and activities
   - Monthly farming reminders and schedules
   - Regional customization for different parts of India

6. **Expert Contact System**
   - Direct connection with agricultural experts
   - Query submission with urgency levels
   - Government contact information and helplines

### 🎯 Key Highlights

- **Multi-language Support**: Available in English, Hindi, and Tamil
- **Mobile-First Design**: Fully responsive interface optimized for mobile devices
- **Offline Capability**: Works without internet connection for basic features
- **User-Friendly Interface**: Simple and intuitive design for farmers with varying technical skills
- **Regional Customization**: Tailored content for different Indian regions
- **Progressive Web App**: Can be installed on mobile devices like a native app

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Architecture**: Modular component-based structure
- **Storage**: LocalStorage for offline data persistence
- **Design System**: Consistent 8px spacing system with comprehensive color palette

## Project Structure

```
smart-crop-advisory/
├── index.html                 # Main dashboard
├── pages/                     # Individual feature pages
│   ├── crop-recommendation.html
│   ├── weather.html
│   ├── market-prices.html
│   ├── pest-disease.html
│   ├── agricultural-calendar.html
│   └── expert-contact.html
├── assets/
│   ├── css/                   # Stylesheets
│   │   ├── main.css          # Global styles
│   │   ├── dashboard.css     # Dashboard specific styles
│   │   ├── recommendation.css
│   │   ├── weather.css
│   │   ├── market.css
│   │   ├── pest-disease.css
│   │   ├── calendar.css
│   │   └── expert-contact.css
│   └── js/                    # JavaScript modules
│       ├── main.js           # Core functionality
│       ├── dashboard.js      # Dashboard logic
│       ├── crop-recommendation.js
│       ├── weather.js
│       ├── market-prices.js
│       ├── pest-disease.js
│       ├── agricultural-calendar.js
│       └── expert-contact.js
└── README.md
```

## Getting Started

1. **Clone or Download**: Get the project files
2. **Open in Browser**: Simply open `index.html` in any modern web browser
3. **No Installation Required**: Pure HTML/CSS/JavaScript - no build process needed

## Features in Detail

### Design System

- **Colors**: 6+ color ramps with primary, secondary, accent, and status colors
- **Typography**: 3 font weights maximum with proper hierarchy
- **Spacing**: Consistent 8px spacing system
- **Components**: Reusable UI components with hover states and micro-interactions

### Responsive Design

- **Mobile First**: Optimized for smartphones and tablets
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Usage Guide

### For Farmers

1. **Getting Started**: Visit the main dashboard to see weather and quick tips
2. **Crop Recommendations**: Input your farm details to get personalized crop suggestions
3. **Weather Planning**: Check 7-day forecasts and farming advice
4. **Market Information**: View current prices and selling tips
5. **Problem Solving**: Use pest & disease identification tools
6. **Planning**: Follow the agricultural calendar for seasonal activities
7. **Expert Help**: Contact agricultural experts for personalized guidance

### For Developers

1. **Modular Architecture**: Each feature is in its own JavaScript module
2. **Easy Customization**: CSS custom properties for easy theming
3. **Extensible**: Add new features by following the existing patterns
4. **No Dependencies**: Pure vanilla JavaScript - no frameworks required

## Contributing

This is an open-source project designed to help farmers. Contributions are welcome!

### Areas for Enhancement

1. **Data Integration**: Connect with real weather APIs and market data
2. **Localization**: Add more regional languages
3. **Offline Features**: Enhanced PWA capabilities
4. **Machine Learning**: Advanced crop recommendation algorithms
5. **Community Features**: Farmer forums and knowledge sharing

## License

This project is developed for educational and humanitarian purposes to support small and marginal farmers in India.

## Support

For technical support or feature requests, please refer to the Expert Contact section within the application.

---

**Built with ❤️ for Indian Farmers**