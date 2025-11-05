# 🌐 InfoHub App

A simple and elegant **React + Vite** web application built by **Pavan Katari** as part of an assignment project.  
This app combines three key utilities — **Weather Forecast**, **Currency Converter**, and **Motivational Quotes** — all within one clean, minimal interface.

---

## 🚀 Live Demo

🔗 [**View Deployed App on Vercel**](https://infohub-etfyr03ky-pavans-projects-bd44ffcf.vercel.app)

---

## 🧩 Features

### 🌦️ Weather
- Get live weather data using the **wttr.in API** (no API key needed).
- Displays temperature, weather description, and an emoji-based icon.
- Handles invalid city names and network errors gracefully.

### 💱 Currency Converter
- Convert between currencies (USD, INR, EUR, GBP).
- Uses **Frankfurter API** for real-time exchange rates.
- Displays conversion result in a clean format.

### 💬 Quotes
- Generates random motivational quotes locally (no API dependency).
- “New Quote” button instantly shows another quote.
- Avoids repeating the same quote and hides “unknown” authors.

---

## 🧠 Tech Stack
- **Frontend:** React (Vite)
- **Styling:** Pure CSS
- **APIs Used:**  
  - [wttr.in](https://wttr.in) (Weather)  
  - [Frankfurter.app](https://www.frankfurter.app/) (Currency Conversion)
- **Deployment:** Vercel

---

## ⚙️ How to Run the Project Locally

```bash
# Clone the repository
git clone https://github.com/pavankatari16/infohub-app.git

# Go to the client folder
cd infohub-app/client

# Install dependencies
npm install

# Run the app
npm run dev

InfoHub-Challenge/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── components/
│   │   │   ├── Weather.jsx
│   │   │   ├── Converter.jsx
│   │   │   └── Quote.jsx
│   │   └── main.jsx
│   └── index.html
│
├── package.json
└── README.md
