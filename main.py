import joblib
from fastapi import FastAPI 
from pydantic import BaseModel, Field
import pandas as pd
from typing import Literal
from fastapi.middleware.cors import CORSMiddleware #helps to connect Frontend with Backend

model = joblib.load('Mental_Health_Model.pkl')


class StudentData(BaseModel):
    age                     : int = Field(..., ge=10, le=100)
    gender                  : Literal["Male", "Female"] = Field(..., description="Gender of the student")
    country                 : str
    academic_level          : Literal['Undergraduate', 'Graduate', 'High School']
    most_used_platform      : Literal['Facebook', 'LinkedIn', 'Instagram', 'Snapchat','Twitter','YouTube', 'TikTok', 'LINE', 'KakaoTalk', 'VKontakte', 'WhatsApp','WeChat']
    purpose_of_use          : Literal['Networking', 'Education', 'Entertainment', 'News']
    avg_daily_usage_hours   : float = Field(..., ge=0, le=24)
    daily_unlocks           : int   = Field(..., ge=0)
    study_hours             : float = Field(..., ge=0, le=24)
    physical_activity_hours : float = Field(..., ge=0, le=24)
    sleep_hours_per_night   : float = Field(..., ge=0, le=24)
    stress_level            : Literal['Medium', 'Low', 'Very High', 'High']


class PredictionResponse(BaseModel):
    predicted_mental_health_score:float


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

top_countries = ['Other','India','USA','Canada','Australia','UK','Germany','Mexico','Turkey','France']

@app.get('/')
def greet():
    return {'Just Checking'}

@app.post('/predict')
def predict(data: StudentData):
    country_group = data.country if data.country in top_countries else "Other"

    input_row = pd.DataFrame([{
        'age' : data.age
        'gender' : data.gender
        'country' : data.country
        'academic_level' : data.academic_level
        'most_used_platform' : data.most_used_platform
        'purpose_of_use' : data.purpose_of_use
        'avg_daily_usage_hours' : data.avg_daily_usage_hours
        'daily_unlocks' : data.daily_unlocks
        'study_hours' : data.study_hours
        'physical_activity_hours' : data.physical_activity_hours
        'sleep_hours_per_night' : data.sleep_hours_per_night
        'stress_level' : data.stress_level
        'Grouped_country' :country_group
    }])

    prediction = model.predict(input_row)[0]
    return PredictionResponse(predicted_mental_health_score=round(float(prediction),2))