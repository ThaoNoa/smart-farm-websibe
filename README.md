🌱 Smart Farm Website

Smart Farm Website is a web-based interactive smart farming system combined with a real physical farm model.
It simulates and controls a smart farm where players (or operators) can manage crops and livestock while responding to real-world weather conditions and IoT/PLC signals.

✨ Features

🎮 Interactive Farm Game

Two play modes: Custom Mode (simulation with 2-day weather loop) and Realtime Mode (live data).

Players take care of crops (greenhouse) and animals (barn).

Smart scoring system: points & money depend on weather-driven decisions.

🌤 Real Weather Integration

Data source: NASA GMAO Model via Open-Meteo API
.

Updates automatically every 5 minutes.

Backend saves weather forecasts (hourly & daily) into MySQL.

🏭 PLC & Real Model Integration

The website connects to a physical smart farm model.

Communication through RedNote, bridging PLC signals ↔ Web interface.

Actions taken on the website (watering, heating, feeding…) reflect in real hardware.

💾 Data & Persistence

MySQL database for storing weather, player stats, and actions.

LocalStorage for game state on frontend.

🛠 Tech Stack

Frontend: HTML, CSS, JavaScript

Backend: Python (FastAPI)

Database: MySQL (Dockerized)

Integration: PLC via RedNote

Containerization: Docker & Docker Compose
