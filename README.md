# FarmWorks AI – Smart Agriculture Workspace

A beginner-friendly full-stack agriculture dashboard built with React, Vite, Node.js, Express and MongoDB.

## Features
- Dashboard with crop, farm and task summaries
- Add and view crops
- Add and view farm details
- Create and complete farm tasks
- Rule-based AI Farming Assistant (demo logic; no paid AI API required)
- Weather information demo card
- Responsive sidebar layout

## Requirements
- Node.js (LTS)
- Visual Studio Code
- MongoDB Community Server (optional for first run; the backend uses temporary demo data when MongoDB is not connected)

## 1. Open the project
Extract the ZIP file. In VS Code, choose **File → Open Folder** and select `FarmWorks-AI`.

## 2. Install dependencies
Open a terminal in the project root and run:

```bash
npm install
npm run install:all
```

## 3. Start the backend
Open Terminal 1:

```bash
cd server
copy .env.example .env
npm run dev
```

The API runs at `http://localhost:5000`.

If you use MongoDB, edit `server/.env` and set your connection string. Example:
`MONGO_URI=mongodb://127.0.0.1:27017/farmworks_ai`

If MongoDB is not running, the app still works using temporary in-memory demo data. Data added in demo mode resets when the backend restarts.

## 4. Start the frontend
Open Terminal 2 from the project root:

```bash
cd client
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

## Folder structure

```text
FarmWorks-AI/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
├── server/
│   ├── config/
│   ├── Controller/
│   ├── middlewares/
│   ├── model/
│   ├── Routes/
│   ├── .env.example
│   ├── package.json
│   └── Server.js
├── package.json
└── README.md
```

## Beginner notes
- `client/src/pages` contains the screens.
- `client/src/components` contains reusable UI parts.
- `client/src/services/api.js` contains frontend API calls.
- `server/Controller` contains request-handling functions.
- `server/model` contains MongoDB schemas.
- `server/Routes` connects URL paths to controllers.
- `server/config/db.js` connects to MongoDB.

The assistant gives simple rule-based suggestions for learning/demo purposes. It is not a substitute for local agricultural expertise.
# shrivishnu_25CC052_smart_agriculture_workspace
