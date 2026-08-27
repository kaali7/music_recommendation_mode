# 🎵 AuraFlow — AI Music Recommendation & Mood Transition Engine

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.1.2-green.svg)](https://flask.palletsprojects.com/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.16-black.svg)](https://nextjs.org/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.9.0-orange.svg)](https://scikit-learn.org/)
[![SQLite](https://img.shields.io/badge/SQLite-3-lightgrey.svg)](https://www.sqlite.org/)

**AuraFlow** is an autonomous, machine-learning-powered music recommendation and emotional state transition system. It curates multi-step music transition pathways and genre-based playlists by computing audio feature similarities (valence, energy, danceability, acousticness, tempo, etc.) over **30,000+ Spotify audio tracks**.

---

## 📸 Screenshots & Showcase

| Dashboard & Mood Creator | Interactive Music Player & History |
| :---: | :---: |
| ![AuraFlow Interface 1](img/music%20(1).png) | ![AuraFlow Interface 2](img/music%20(2).png) |

---

## ✨ Key Features

- 🌈 **6-Step Dynamic Mood Transition**: Seamlessly bridges your current mood state (e.g. *Stressed* or *Sad*) to your target mood state (e.g. *Calm* or *Cheerful*) through a 6-stage audio feature interpolation pathway.
- 🧠 **Smart Mood Normalization**: Automatically normalizes user inputs and maps UI aliases (`Happy` ➔ `Cheerful`, `Excited` ➔ `Energetic`, `Melancholy` ➔ `Sad`, `Peaceful` ➔ `Calm`).
- 🎷 **Genre Explorer & Top-30 Curation**: Browse and load top popularity-ranked playlists across 35+ musical genres (Rock, Jazz, Lofi, Afrobeats, Pop, etc.).
- 💾 **Dual-Database History & Favorites Tracking**: Powered by Flask-SQLAlchemy with distinct SQLite database binds for favorite tracks (`favorite.db`) and listening history (`history.db`).
- 🎨 **Modern Next.js 14 Web UI**: Built with React 18, TypeScript, Tailwind CSS, Lucide icons, dark mode support, and interactive audio playback controllers.

---

## 📐 System Architecture & Data Flow

```
+---------------------------------------------------------------------------------+
|                               Next.js 14 Frontend                               |
|         [ Mood Creator ]    |    [ Genre Explorer ]    |    [ History/Favs ]    |
+---------------------------------------------------------------------------------+
                                         |
                                    HTTP / JSON
                                         v
+---------------------------------------------------------------------------------+
|                                 Flask REST API                                  |
|   /api/playlist/mood-transition   |   /api/genres   |   /api/favorite/...       |
+---------------------------------------------------------------------------------+
                                         |
                 +-----------------------+-----------------------+
                 v                                               v
+----------------------------------+           +----------------------------------+
|     ML Mood Recommendation       |           |     Flask-SQLAlchemy ORM        |
|  - Mood Normalization            |           |  - history.db (History)          |
|  - Euclidean Pathway Distance    |           |  - favorite.db (Favorites)       |
|  - RobustScaler + PCA Pipeline   |           +----------------------------------+
|  - Cosine Track Matching         |
+----------------------------------+
                 |
                 v
+----------------------------------+
|      Spotify Audio Datasets      |
|  (spotify.csv, mood.csv, etc)    |
+----------------------------------+
```

---

## 🚀 How to Run the Project

### 📋 Prerequisites

Make sure you have installed:
- **Python 3.10+** (check with `python --version`)
- **Node.js 18+ & npm** (check with `node -v` and `npm -v`)

---

### 1️⃣ Step 1: Set Up & Run the Flask Backend

Open a terminal (PowerShell or Command Prompt) and navigate to the `backend` folder:

```powershell
cd backend
```

#### A. Create and Activate Virtual Environment
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```
*(On PowerShell, if you get a script execution policy error, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` first).*

#### B. Install Python Dependencies
```powershell
pip install flask flask-cors flask-sqlalchemy python-dotenv pandas numpy scikit-learn
```

#### C. Create Environment File (`.env`)
Create a file named `.env` inside the `backend/` directory:
```env
HISTORY_URL=sqlite:///history.db
FAVORITE_URL=sqlite:///favorite.db
```

#### D. Start the Backend Server
```powershell
python app.py
```
*(The backend runs on `http://127.0.0.1:5000`)*

---

### 2️⃣ Step 2: Set Up & Run the Next.js Frontend

Open a **new separate terminal window** and navigate to the `frontend` directory:

```powershell
cd frontend
```

#### A. Install Node Dependencies
```powershell
npm install
```
*(If on Windows PowerShell, run `npm.cmd install` if script execution is restricted).*

#### B. Start the Frontend Server
```powershell
npm run dev
```
*(Or `npm.cmd run dev`)*

---

### 3️⃣ Step 3: Open in Browser

Open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)** *(or `http://localhost:3001` if port 3000 was in use)*

---

## 📁 Directory Structure

```
music_recommendation_mode/
├── backend/
│   ├── app.py                 # Flask entry point & CORS configuration
│   ├── config.py              # Database configuration & environment loading
│   ├── requirements.txt       # Python dependencies
│   ├── data/                  # Spotify & mood audio feature CSV datasets
│   ├── instance/              # SQLite database files (history.db & favorite.db)
│   ├── ml_model/
│   │   └── mood_engine.py     # Machine Learning distance pipeline & mood algorithms
│   ├── models/                # SQLAlchemy database models
│   └── routes/                # Flask API routes (mood_playlist, favorite, history)
├── frontend/
│   ├── app/                   # Next.js App Router pages & API handlers
│   ├── components/            # UI components (PlaylistCreator, ListeningHistory, GenreBrowser)
│   ├── lib/                   # API utilities & helpers
│   └── package.json           # Frontend dependencies & scripts
├── img/                       # README images and screenshots
└── music_info.json            # Project metadata schema
```

---

## 🛠️ Troubleshooting & Notes

- **CORS Errors**: The backend CORS is configured for `localhost:3000` and `localhost:3001`. If running on a different port, update the `origins` array in `backend/app.py`.
- **Database Path Errors**: Flask-SQLAlchemy 3.x resolves relative SQLite URIs against `app.instance_path`. Ensure `.env` specifies `sqlite:///history.db` instead of `sqlite:///instance/history.db`.
