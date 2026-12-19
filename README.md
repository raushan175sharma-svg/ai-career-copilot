# AI Career Copilot 

An AI-powered career assistant that analyzes resumes and provides personalized feedback to help job seekers improve their career prospects.

##  Features

- Upload resumes in PDF format.
- AI-powered resume analysis.
- Resume score out of 100.
- Strengths and weaknesses identification.
- Technical skills analysis.
- Missing skills recommendations.
- Project feedback.
- Personalized career action plan.

##  Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js
- **PDF Processing:** pdf-parse
- **AI:** Ollama, Gemma 3 (4B)

##  Screenshots

### Homepage
![AI Career Copilot Homepage](screenshots/homepage.png)

### Resume Analysis
![AI Resume Analysis Result](screenshots/analysis.png)

##  Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Start the AI model

Install Ollama and run:

```bash
ollama run gemma3:4b
```

### 3. Start the backend

```bash
cd backend
npm install
node server.js
```

Backend: `http://localhost:5000`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:3000`


##  Author

Raushan Kumar

GitHub: [raushan175](https://github.com/raushan175)