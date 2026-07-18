
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel, Field
from calculator import calculate_bmi


class Bmi(BaseModel):
    # meters, #field(gt=0) allows values anything above the 0
    height: float = Field(gt=0)
    weight: int = Field(gt=0)    # kilograms


app = FastAPI(
    title="BMI CALCULATOR",
    description="caculates the body mass index value displays the health",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "BMI calculator"
    }


@app.post("/bmi/")
async def create_bmi(data: Bmi):
    result = calculate_bmi(data.height, data.weight)

    return result
