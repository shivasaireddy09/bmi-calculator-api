# BMI Calculator API

A simple REST API built with FastAPI that calculates Body Mass Index (BMI) and returns the BMI category.

## Features

- Calculate BMI
- Returns BMI value
- Returns BMI category
- Input validation using Pydantic
- Interactive API documentation with Swagger UI

## Tech Stack

- Python
- FastAPI
- Pydantic
- Uvicorn

## Project Structure

```
BMI-CAL/
│
├── backend/
│   ├── main.py
│   ├── calculator.py
│   └── requirements.txt
│
├── frontend/
├── .gitignore
└── README.md
```

## Installation

```bash
pip install -r backend/requirements.txt
```

## Run

```bash
cd backend
uvicorn main:app --reload
```

## API Endpoint

POST `/bmi/`

Example Input

```json
{
  "height": 1.75,
  "weight": 70
}
```