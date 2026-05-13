# AI-First CRM HCP Module

An AI-powered CRM system designed for Healthcare Professional (HCP) interaction management for life sciences and pharmaceutical field representatives.

The system allows representatives to log doctor interactions using either:
- Structured forms
- Conversational AI chat interface

AI automatically summarizes interactions and generates insights using Groq LLMs.

---

# Features

- AI-powered HCP interaction logging
- Conversational CRM chat interface
- AI-generated interaction summaries
- Modern React dashboard UI
- FastAPI backend
- Groq LLM integration
- LangGraph-ready architecture
- Tailwind CSS responsive design

---

# Tech Stack

## Frontend
- React.js
- Tailwind CSS
- Axios
- Vite

## Backend
- Python
- FastAPI
- LangChain
- LangGraph

## AI Models
- Groq API
- llama-3.3-70b-versatile

## Database (Planned)
- PostgreSQL

---

# Project Structure

```bash
ai-first-crm/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── api/
│   │   ├── tools/
│   │   └── main.py
│   │
│   ├── test_groq.py
│   └── requirements.txt
│
└── README.md
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <your-github-repo-link>
cd ai-first-crm
```

---

# Backend Setup

## 1. Navigate to Backend

```bash
cd backend
```

## 2. Create Virtual Environment

```bash
python -m venv venv
```

## 3. Activate Environment

### Windows

```bash
venv\Scripts\activate
```

### Mac/Linux

```bash
source venv/bin/activate
```

---

## 4. Install Dependencies

```bash
pip install fastapi uvicorn langchain langchain-groq python-dotenv
```

---

## 5. Create `.env`

Create a `.env` file inside backend folder:

```env
GROQ_API_KEY=your_groq_api_key
```

---

## 6. Run Backend

```bash
python -m uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

Swagger Docs:

```bash
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## 1. Navigate to Frontend

```bash
cd frontend
```

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Install Axios

```bash
npm install axios
```

---

## 4. Run Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# AI Workflow

1. User logs doctor interaction
2. Frontend sends interaction to FastAPI backend
3. Backend sends request to Groq LLM
4. AI generates interaction summary
5. Summary displayed on CRM dashboard

---

# Example Interaction

Input:

```text
Visited Dr. Sharma at Apollo Hospital. Discussed diabetes medication effectiveness and requested sample packs.
```

AI Output:

```text
Dr. Sharma showed positive engagement regarding diabetes treatment outcomes and requested sample packs for patients. Follow-up recommended.
```

---

# Future Enhancements

- PostgreSQL integration
- LangGraph multi-agent workflows
- Voice-to-text interaction logging
- Sentiment analysis
- Follow-up recommendations
- HCP profile management
- Authentication & role-based access

---

# Author

Rohit Chavan
