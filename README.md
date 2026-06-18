# 🌤️ Climora

A modern, responsive weather intelligence dashboard built with React.js, providing real-time weather updates, 7-day forecasts, environmental insights, and smart recommendations.

## 🛠️ Tech Stack Used

### Frontend
- **React.js** – Component-based UI development
- **Tailwind CSS** – Utility-first styling framework
- **React Icons** – Icon library for UI elements
- **Recharts** – Data visualization and interactive charts

### State Management
- **Context API** – Global state management for theme and preferences

### API Integration
- **OpenWeather API** – Real-time weather and forecast data

### Data Persistence
- **localStorage** – Stores user preferences such as:
- Theme selection (Dark/Light)
- Temperature unit (°C/°F)
- Recently searched cities

### Development Tools
- **Vite** – Fast frontend build tool and development server
- **Git & GitHub** – Version control and repository management

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
```

### 2. Navigate to the Project Directory
```bash
cd climora
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:
```env
VITE_WEATHER_API_KEY=your_openweather_api_key
```

Get your API key from:
https://openweathermap.org/api

### 5. Start the Development Server
```bash
npm run dev
```

### 6. Build for Production
```bash
npm run build
```

### 7. Preview Production Build
```bash
npm run preview
```

## 📦 Key Features

- Real-time weather updates
- 7-day weather forecast
- Temperature trend visualization
- Wind status monitoring
- UV Index tracking
- Air Quality insights
- Smart weather recommendations
- Dark & Light theme support
- Celsius/Fahrenheit toggle
- Responsive design for all devices

---