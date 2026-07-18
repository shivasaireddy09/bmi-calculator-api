# 🏥 BMI Calculator

A full-stack BMI Calculator built with **React** and **FastAPI**. Users can enter their height and weight to calculate their Body Mass Index (BMI) and receive their BMI category, health advice, and potential health risks.

---

## 🚀 Live Demo

- Frontend: https://bmi-calculator-api-mauve.vercel.app/
- Backend API: https://bmi-calculator-api-9qgi.onrender.com
- API Docs: https://bmi-calculator-api-9qgi.onrender.com/docs

---

## ✨ Features

- Calculate Body Mass Index (BMI)
- Display BMI category
- Health advice based on BMI
- Health risk information
- Input validation using Pydantic
- Responsive React user interface
- Interactive FastAPI Swagger documentation

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript (JSX)
- CSS
- Axios

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn

### Deployment
- Vercel
- Render

### Version Control
- Git
- GitHub

---

## 📂 Project Structure

```text
BMI-CAL/
│
├── backend/
│   ├── main.py
│   ├── calculator.py
│   ├── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPO>
cd BMI-CAL
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoint

### POST `/bmi/`

### Request

```json
{
  "height": 1.75,
  "weight": 70
}
```

### Response

```json
{
  "BMI": 22.86,
  "category": "Normal",
  "advice": "Maintain a balanced diet and regular exercise.",
  "problem": "Low health risk."
}
```

---

## 📸 Screenshots

(Add screenshots of your application here.)

---

## 📜 License

This project is created for learning and portfolio purposes.