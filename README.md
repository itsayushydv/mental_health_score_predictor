# 🧠 Mental Health Score Predictor

A machine learning web application that estimates a student's mental-health score using social-media habits, academic routine, sleep, physical activity, and self-reported stress levels.

The project combines a trained regression model with a FastAPI backend and a browser-based interface.

> **Disclaimer:** This is an educational machine-learning project, not a psychological assessment or medical tool. Predictions should not be used to diagnose mental-health conditions or make treatment decisions.

## 🚀 Live Demo

[Open Mental Health Score Predictor](https://mental-health-score-predictor-ipynb-1.onrender.com/)

## ✨ Features

- Enter student and lifestyle-related information through a web form.
- Validate inputs before sending them to the prediction API.
- Generate predictions using a pre-trained regression model.
- Display results through a visual score gauge.
- FastAPI-powered prediction endpoint.
- Pydantic-based input validation.

## 📊 Dataset

The project uses the [Student Social Media and Mental Health Impact dataset](https://www.kaggle.com/datasets/saurabhstudyadda/student-social-media-and-mental-health-impact-csv).

| Property | Description |
|---|---|
| Dataset Size | 5,000 rows |
| Features | 12 input features |
| Total Columns | 13 |
| Problem Type | Regression |
| Target Variable | Mental_Health_Score |

## 🧩 Input Features

| Feature | Description |
|---|---|
| Age | Student's age |
| Gender | Gender category |
| Country | Country |
| Academic Level | Educational level |
| Most Used Platform | Primary social-media platform |
| Purpose of Use | Main usage purpose |
| Average Daily Usage | Daily social-media usage |
| Daily Unlocks | Phone unlock frequency |
| Study Hours | Daily study duration |
| Physical Activity | Daily physical activity |
| Sleep Hours | Sleep duration |
| Stress Level | Self-reported stress category |

## 🛠️ Tech Stack

**Machine Learning & Data Analysis**
- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Joblib

**Backend**
- FastAPI
- Pydantic
- Uvicorn

**Frontend**
- HTML
- CSS
- JavaScript

**Deployment**
- Render

## ⚙️ How It Works

1. User enters the required information through the web interface.
2. JavaScript validates the input and prepares a JSON payload.
3. Frontend sends a POST request to the FastAPI `/predict` endpoint.
4. Pydantic validates the incoming data.
5. Backend prepares the input dataframe.
6. The pre-trained regression model generates a prediction.
7. The API returns the predicted score.
8. Frontend displays the result through a visual gauge.

## 🗂️ Project Structure

```text
mental_health_score_predictor/
│
├── Mental_Health_Score_Predictor.ipynb
├── Mental_Health_Model.pkl
├── main.py
├── index.html
├── style.css
├── script.js
├── requirements.txt
└── README.md
```

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/itsayushydv/mental_health_score_predictor.git

cd mental_health_score_predictor
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it:

**Windows:**

```bash
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the FastAPI server

```bash
uvicorn main:app --reload
```

The API will be available at:

- Application: `http://127.0.0.1:8000`
- API Documentation: `http://127.0.0.1:8000/docs`

Make sure `API_BASE` in `script.js` points to your local API URL when running locally.

## 🔌 API Reference

### POST `/predict`

Accepts student information and returns a predicted mental-health score.

**Example Request:**

```json
{
  "age": 21,
  "gender": "Male",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "YouTube",
  "purpose_of_use": "Education",
  "avg_daily_usage_hours": 3.5,
  "daily_unlocks": 60,
  "study_hours": 5.0,
  "physical_activity_hours": 1.0,
  "sleep_hours_per_night": 7.5,
  "stress_level": "Medium"
}
```

**Example Response:**

```json
{
  "predicted_mental_health_score": 7.25
}
```

*The response value is illustrative. Actual predictions depend on the trained model and submitted input.*

## ⚠️ Limitations

- The model learns patterns from a specific dataset and may not generalize to all populations.
- Dataset-derived scores are not clinically validated mental-health measurements.
- Self-reported information may be subjective or inaccurate.
- Predictions may reflect biases present in the training data.
- This application is intended only for educational demonstration.

## 🔭 Future Improvements

- Add cross-validation and a reproducible model evaluation report.
- Implement automated API testing.
- Add model versioning and experiment tracking.
- Improve monitoring and error handling.
- Evaluate model performance across different data subgroups.

## 👨‍💻 Author

**Ayush Yadav**

- GitHub: [@itsayushydv](https://github.com/itsayushydv)
- Repository: [Mental Health Score Predictor](https://github.com/itsayushydv/mental_health_score_predictor)

---

If you find an issue or have a suggestion, feel free to open a GitHub issue.
