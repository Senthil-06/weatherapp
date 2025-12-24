# Weather App

A React-based weather application that fetches and displays real-time weather data using the OpenWeather API.

This project demonstrates practical usage of external APIs, React hooks, and component-based UI development. It is my second project, built to strengthen core frontend fundamentals.

---

## Tech Stack
- React (Vite)
- JavaScript (ES6+)
- CSS
- OpenWeather API

---

## Features
- Search weather by city name
- Displays:
  - Temperature (°C)
  - Humidity
  - Wind speed
  - Weather condition icon
- Default city weather on initial load
- Controlled form input with submit support
- Environment variable based API key handling

---

## Setup

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd weather-app
2. Install dependencies
   ```bash
   npm install
3. Create a .env file in the root directory
   ```bash
   VITE_APP_ID=your_openweather_api_key_here
4. Start the development server
   ```bash
   npm run dev


---

## API

This project uses the OpenWeather API to fetch current weather data and condition icons.
You’ll need to generate your own free API key from their website and add it to the .env file.

---

## Key learnings
- Integrating third-party APIs in a React application
- Translating UI layouts into structured components
- Safe handling of environment variables

---

## Future Improvements
- Add loading and error states
- Improve mobile responsiveness
- Add multi-day weather forecast