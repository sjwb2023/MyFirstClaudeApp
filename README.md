# 🗂️ Task Board

A full-stack task management app built with **React + FastAPI**.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS |
| Backend | Python 3.11, FastAPI, SQLite |
| ORM | SQLModel |

## Features

- ✅ Create, edit, and delete tasks
- 🎯 Priority levels: Low, Medium, High
- 📋 Status columns: Todo → In Progress → Done
- 🔍 Filter tasks by status or priority
- 💾 Persistent SQLite storage

## Getting Started

### Backend

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at http://localhost:8000  
Swagger docs at http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at http://localhost:5173

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/tasks` | List all tasks |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks/{id}` | Update a task |
| DELETE | `/tasks/{id}` | Delete a task |
