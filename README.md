# AI Intent Handler

AI-powered frontend application that interprets natural language commands and translates them into **structured UI actions**. Instead of generating text, the AI acts as a **decision engine** that controls application behavior in a safe, deterministic way.

This project focuses on **AI reasoning, confidence handling, and UX for uncertainty**, rather than chat-style interactions.

---

## ✨ What this app does

- Accepts natural language commands (e.g. _"open the latest project"_)
- Uses an LLM to **interpret intent**, not generate UI text
- Returns structured actions like:
  - Open a project
  - Filter projects
  - Sort projects

- Includes:
  - Confidence scoring
  - Clarification handling for ambiguous commands
  - Conversational context ("that one", "previous project")

The UI reacts deterministically to AI output — the AI never mutates state directly.

---

## 🧠 Key concepts demonstrated

- AI as a **reasoning layer**, not a chatbot
- Strict AI response schemas (validated on the backend)
- Confidence-aware UX
- Safe handling of ambiguous or low-confidence AI responses
- Clean separation between AI logic and UI state

---

## 🛠 Technologies

### Frontend

- React
- TypeScript
- Vite
- Zustand (state management)
- Material UI (MUI)

### Backend

- Node.js
- Express
- TypeScript
- Groq SDK (LLM provider)
- Zod (schema validation)

---

## 📁 Project structure

```txt
ai-intent-handler/
├─ frontend/        # React application
├─ backend/         # Express + AI logic
└─ README.md
```

---

## 🚀 Running locally

### 1️⃣ Clone the repository

```bash
git clone <repo-url>
cd ai-intent-handler
```

---

### 2️⃣ Run the backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=3001
```

Start the backend:

```bash
npm run dev
```

The backend will run at:

```
http://localhost:3001
```

---

### 3️⃣ Run the frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/`:

```env
VITE_API_URL=http://localhost:3001
```

Start the frontend:

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

---

## 🧪 Example commands to try

- "open the latest project"
- "open the landing page project"
- "show frontend projects"
- "sort by newest"
- "open that one"

---
