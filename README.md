# Student Speaking Assessment Report

This project is a simple full-stack web application that displays a student's
speaking assessment report, similar to IELTS/SpeechAce style reports.

It was built as a functional prototype to demonstrate frontend UI skills,
basic backend handling, and clean code structure.

---

## Tech Stack

### Frontend
- React (Vite)
- JavaScript
- Chart.js (for score visualization)
- CSS

### Backend
- Node.js
- Express
- JSON (used as a data source)

---

## Features

- Displays overall speaking score (out of 9)
- Shows skill-wise scores:
  - Pronunciation
  - Fluency
  - Vocabulary
  - Grammar
- Dynamic descriptive feedback based on score range
- Visual representation using a bar chart
- Clean and simple UI focused on readability

---


## Project Structure

student_assessment_report/
├── backend/
│   ├── server.js
│   └── data.json
└── frontend/
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        ├── components/
        └── styles/


## How to Run

### Backend
cd backend
npm install
node server.js

### Frontend
cd frontend
npm install
npm run dev



## API & Data

GET /api/report

Scores are stored in backend/data.json.
Editing this file updates the frontend dynamically.



## Feedback Logic

- Score ≥ 8: Excellent performance with strong control
- Score 6–7: Good performance with minor inaccuracies
- Score < 6: Needs improvement

