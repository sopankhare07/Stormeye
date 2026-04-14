<<<<<<< HEAD


# 🌩️ StormEye - Weather Forecast App

StormEye is a modern and responsive weather application built using **React + Vite**. It provides real-time weather updates, forecasts, and alerts with a clean UI and smooth user experience.

---

## 🚀 Features

* 🌍 Search weather by city
* 🌡️ Real-time temperature, humidity, and wind data
* ⏱️ Hourly weather forecast
* 📅 Weekly weather forecast
* ⚠️ Weather alerts and notifications
* ⭐ Save favorite locations
* 🎨 Clean and responsive UI

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **API Calls:** Axios
* **Icons:** Lucide React
* **Styling:** CSS

---

## 📂 Project Structure

```
stormeye/
│── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── WeatherHero.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── WeeklyForecast.jsx
│   │   ├── MetricsPanel.jsx
│   │   ├── AlertsView.jsx
│   │   └── ...
│   ├── utils/
│   │   └── alerts.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
│── public/
│── index.html
│── package.json
│── vite.config.js
│── .env.example
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**

```bash
git clone https://github.com/your-username/stormeye.git
cd stormeye
```

2. **Install dependencies**

=======
# 🌪️ StormEye — Weather & Disaster Alert App

A dark, radar-aesthetic weather app built with React + Vite that shows real-time forecasts and early natural disaster alerts.

## Setup

### 1. Install dependencies
>>>>>>> 631e056 (Initial commit)
```bash
npm install
```

<<<<<<< HEAD
3. **Setup environment variables**

Create a `.env` file and add your weather API key:

```
VITE_WEATHER_API_KEY=your_api_key_here
```

4. **Run the development server**

```bash
npm run dev
```

5. Open in browser:

```
http://localhost:5173
```

---

## 📦 Build for Production

```bash
npm run build
```

Preview build:

```bash
npm run preview
```

---

## 🔑 API Used

* Weather API (like OpenWeatherMap or similar)

---

## 📸 Screenshots

<img width="1878" height="961" alt="image" src="https://github.com/user-attachments/assets/c6649257-afa5-4a49-870c-07696134b5c2" />


---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork this repo and submit a pull request.

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 💡 Future Improvements

* 🌙 Dark mode
* 📍 Auto-detect user location
* 📊 Weather charts & analytics
* 🔔 Push notifications

---

## 👨‍💻 Author

**Your Name**

* GitHub: [https://github.com/sopankhare07](https://github.com/sopankhare07)

---

If you want, I can also:

* 🔥 Customize this README for Fiverr/portfolio
* 🎯 Add badges (stars, forks, tech stack)
* 🖼️ Create preview images for GitHub

Just tell me!
=======
### 2. Get your free API key
- Go to https://openweathermap.org/api
- Sign up and copy your API key (free tier is enough)

### 3. Create your .env file
```bash
cp .env.example .env
```
Then open `.env` and replace `your_api_key_here` with your actual key:
```
VITE_OPENWEATHER_API_KEY=abc123yourkeyhere
```

### 4. Run the app
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

## Features
- 🌡️ Current weather (temp, feels like, min/max)
- ⏱️ 8-hour hourly forecast
- 📅 7-day daily forecast
- 🚨 Smart disaster alerts (tornado, hurricane, flood, heatwave, blizzard, fog, high wind)
- 💧 Humidity, wind, pressure, visibility metrics
- ⚡ Quick-search 6 major cities
- 🎨 Dark industrial radar UI

## Alert Levels
| Level    | Examples                                   |
|----------|--------------------------------------------|
| EXTREME  | Tornado, Flash Flood, Hurricane, Extreme Heat |
| SEVERE   | Thunderstorm, High Wind, Blizzard, Heat    |
| WATCH    | Flood Watch                                |
| ADVISORY | Dense Fog                                  |

## Build for production
```bash
npm run build
```
>>>>>>> 631e056 (Initial commit)
