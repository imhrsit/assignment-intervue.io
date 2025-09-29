# 📊 Assignment - Intervue.io Live Polling System

A real-time polling application where teachers can create polls and students can answer them, with live result updates for both parties.

## 📋 Project Overview

This is a full-stack polling application built with React (frontend) and Express.js (backend), featuring real-time communication through Socket.io and MongoDB Atlas for data persistence.

---

## ✨ Features

### 👨‍🏫 Teacher
- Create polls with a configurable time limit (default 60s).
- Start a new question only if all students have answered or no active poll exists.
- View live results in real-time.
- See a list of connected students.
- **Remove students** if needed.
- View past poll history.
- Chat with students via popup.

### 👩‍🎓 Student
- Enter a unique name (per tab).
- Receive questions live from the teacher.
- Submit answers (limited to one per poll).
- See live poll results after submission or after time expires.
- Participate in real-time chat with teacher and peers.

### 🌟 Bonus
- Floating chat widget (teacher ↔ student).
- Poll history stored server-side (not just locally).
- Responsive, clean UI inspired by the given Figma designs.

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, React Router, Socket.io-client
- **Backend:** Node.js, Express.js, Socket.io
- **Deployment:**  
  - Frontend → Vercel  
  - Backend → Vercel

---

## 🚀 Deployment

### Live URLs
- **Frontend:** [https://assignment-intervue-frontend-7wlm5adls.vercel.app](https://assignment-intervue-frontend-7wlm5adls.vercel.app)
- **Backend:** [https://assignment-intervue-backend-5f9ff3vzg.vercel.app](https://assignment-intervue-backend-5f9ff3vzg.vercel.app)

### Deploy on Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   vercel login
   ```

2. **Deploy Backend:**
   ```bash
   cd server
   vercel --prod
   ```

3. **Deploy Frontend:**
   ```bash
   cd client
   # Update .env.production with your backend URL
   vercel --prod
   ```

4. **Configure CORS:**
   - Add your frontend URL to backend's `CORS_ORIGINS` environment variable in Vercel dashboard

---

## 🚀 Local Development

If you want to run the app locally:

### 1. Clone repo
```bash
git clone https://github.com/imhrsit/assignment-intervue.io.git
cd assignment-intervue.io
```

### 2. Start Backend
```bash
cd server
npm install
npm start
```
Runs on http://localhost:8080

### 3. Start Frontend
```bash
cd ../client
npm install
```
Create a .env file inside /client:

```ini
VITE_SERVER_URL=http://localhost:8080
```
Then run:

```bash
npm run dev
```
Frontend runs on http://localhost:5173


## 📂 Project Structure
```
assignment-intervue.io/
├── client/        # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── server/        # Express + Socket.io backend
│   ├── index.js
│   └── package.json
└── README.md
```

## 🎨 UI/UX Features

- **Modern Design:** Clean, contemporary interface with purple gradient theme
- **Responsive Layout:** Works seamlessly on desktop and mobile devices
- **Interactive Elements:** Smooth hover effects and transitions
- **Role-based Selection:** Intuitive card-based role selection on landing page
- **Real-time Updates:** Live polling results with animated progress bars
- **Accessibility:** Keyboard navigation and screen reader support

## 📝 Assignment Implementation

This project fulfills all the requirements of the Intervue.io assignment:

✅ **Core Features:**
- Real-time polling system with Socket.io
- Teacher can create polls with multiple options
- Students can submit answers
- Live result updates for both parties
- Time limit functionality
- Student management (remove students)

✅ **Enhanced Features:**
- Modern, responsive UI design
- Real-time chat system
- Poll history tracking
- Smooth animations and transitions
- Accessibility improvements
- Clean code structure

---

**Created by Harsh Tiwari**