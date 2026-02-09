# 🌍 PlanMyTrip - AI-Powered Travel Planning

An intelligent travel planning web application that generates personalized day-by-day itineraries using Claude AI, with Google Maps integration for route visualization.

## ✨ Features

- **AI-Powered Itineraries** - Claude AI generates detailed, personalized travel plans
- **Smart Budget Filtering** - Real-time adjustments based on your budget level
- **Interactive Maps** - Google Maps integration with routes and markers
- **Day-by-Day Breakdown** - Morning, afternoon, and evening activities
- **Insider Tips** - Local advice and hidden gems for each destination
- **Alternative Suggestions** - Flexible options for weather or preference changes
- **Download & Share** - Export as PDF or share on social media
- **Mobile Responsive** - Beautiful design on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to the project:**
   ```bash
   cd planmytrip
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API keys (optional for demo mode):
   ```
   VITE_CLAUDE_API_KEY=your_claude_api_key
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   ```
   http://localhost:5173
   ```

## 🔑 API Keys (Optional)

The app works without API keys using built-in demo itineraries for popular destinations (Tokyo, Paris, New York). For full functionality:

### Claude API (Anthropic)
1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Create an account and generate an API key
3. Add to `.env` as `VITE_CLAUDE_API_KEY`

### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project and enable:
   - Maps JavaScript API
   - Places API
3. Create credentials and add to `.env` as `VITE_GOOGLE_MAPS_API_KEY`

> ⚠️ **Note:** Google Maps API requires billing enabled (includes $200/month free credit)

## 📁 Project Structure

```
planmytrip/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header/          # Navigation header
│   │   ├── Hero/            # Landing page hero section
│   │   ├── TripInputForm/   # Multi-step trip configuration
│   │   ├── LoadingScreen/   # AI generation loading
│   │   ├── ItineraryDisplay/# Main itinerary view
│   │   ├── ActivityCard/    # Individual activity cards
│   │   ├── BudgetTracker/   # Budget progress tracking
│   │   ├── InteractiveMap/  # Google Maps integration
│   │   └── ShareModal/      # Social sharing modal
│   ├── services/
│   │   ├── claudeApi.js     # Claude AI integration
│   │   ├── demoData.js      # Demo itinerary data
│   │   └── downloadService.js # PDF export
│   ├── App.jsx
│   ├── App.css
│   ├── index.css            # Global styles
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── README.md
```

## 🎨 Design Features

- **Modern UI** - Glassmorphism, gradients, and smooth animations
- **Dark Theme** - Easy on the eyes with vibrant accents
- **Budget Indicators** - Color-coded costs (green/yellow/red)
- **Activity Icons** - Visual categorization by type
- **Responsive Layout** - Mobile-first design approach

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Axios** - API requests
- **React DatePicker** - Date selection
- **jsPDF** - PDF generation
- **Lucide React** - Icons
- **Google Maps API** - Map integration
- **Claude API** - AI itinerary generation

## 📋 Sample Itineraries

The app includes pre-built demo itineraries for:

- 🗼 **Tokyo, Japan** - Temples, ramen, anime, and modern culture
- 🗼 **Paris, France** - Art, cuisine, romance, and history
- 🗽 **New York, USA** - Broadway, museums, landmarks, and food

## 🔧 Budget Levels

| Level | Description | Est. Daily (per person) |
|-------|-------------|------------------------|
| Economy | Budget-friendly | $50-100 |
| Moderate | Balanced comfort | $150-300 |
| Luxury | Premium experiences | $400+ |

## 📦 Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder, ready for deployment.

## 🚀 Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---

Made with ❤️ by PlanMyTrip Team
