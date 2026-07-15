# AI-First CRM

## Overview
AI-First CRM is a healthcare CRM application that allows users to:
- Extract HCP interaction details using AI.
- Edit extracted details before saving.
- Search interactions by HCP name.
- Update existing interactions.

## Tech Stack

### Frontend
- React
- Material UI
- Axios

### Backend
- Node.js
- Express.js
- SQLite (or your database)

## Features
- AI-assisted interaction extraction
- HCP interaction management
- Search by HCP
- Edit and update interactions
- Responsive UI

## Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/AI-First-CRM.git
cd AI-First-CRM
```

### Backend

```bash
cd backend
npm install
npm start
```

Runs on:

```
http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```
http://localhost:5173
```

## API Endpoints

- POST /chat
- GET /search
- PUT /interaction/:id

## Project Structure

```
frontend/
backend/
README.md
```

## Author

Vihari Mulkala