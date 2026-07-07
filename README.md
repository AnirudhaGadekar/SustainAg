<div align="center">

# 🌿 SustainAg

### AI-Powered Smart Agriculture Platform

**Crop Recommendation · Fertilizer Suggestion · Plant Disease Detection**

<br/>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?style=for-the-badge&logo=pandas&logoColor=white)

![Type](https://img.shields.io/badge/Type-Capstone%20Project-blueviolet?style=flat-square)
![Year](https://img.shields.io/badge/Year-2025-green?style=flat-square)
![Models](https://img.shields.io/badge/ML%20Models-5-orange?style=flat-square)
![Disease Classes](https://img.shields.io/badge/Disease%20Classes-38-red?style=flat-square)

</div>

---

## 📖 About

**SustainAg** is a final-year capstone project that brings machine learning to the fingertips of farmers. Built as a Flask web application, it uses trained ML models to provide three core AI-powered recommendations:

- 🌾 **Crop Recommendation** — suggests the best crop based on soil nutrients, pH, rainfall, temperature and humidity
- 🧪 **Fertilizer Suggestion** — identifies nutrient deficiency/excess and recommends corrective action
- 🍃 **Plant Disease Detection** — classifies plant diseases from leaf images using a ResNet9 deep learning model trained to 99% accuracy

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌾 Crop Recommendation | Input N, P, K, pH, rainfall → get the optimal crop |
| 🧪 Fertilizer Suggestion | Input crop + NPK values → get fertilizer correction advice |
| 🍃 Disease Detection | Upload a leaf image → identify disease from 38 classes |
| ☁️ Weather Integration | Auto-fetches temperature & humidity for the user's city |
| 📱 Responsive UI | Mobile-friendly design across all pages |

---

## 🧠 ML Models

| Model | Task | Algorithm |
|---|---|---|
| `RandomForest.pkl` | Crop Recommendation | Random Forest Classifier |
| `NBClassifier.pkl` | Crop Recommendation (alt) | Naïve Bayes |
| `SVMClassifier.pkl` | Crop Recommendation (alt) | Support Vector Machine |
| `XGBoost.pkl` | Crop Recommendation (alt) | XGBoost |
| `plant_disease_model.pth` | Disease Detection | ResNet9 (PyTorch) — 99% accuracy |

---

## 🗂️ Project Structure

```
SustainAG/
│
├── 📁 app/                          # Flask web application
│   ├── app.py                       # Main Flask routes & logic
│   ├── config.py                    # App configuration
│   ├── 📁 templates/                # HTML pages
│   │   ├── index.html               # Home page
│   │   ├── crop.html                # Crop recommendation form
│   │   ├── fertilizer.html          # Fertilizer suggestion form
│   │   ├── disease.html             # Disease detection upload
│   │   └── ...                      # Result & layout templates
│   ├── 📁 static/                   # CSS, JS, images
│   └── 📁 utils/                    # Helper modules
│       ├── disease.py               # 38-class disease description dict
│       ├── fertilizer.py            # Fertilizer advice dictionary
│       └── model.py                 # ResNet9 model definition
│
├── 📁 models/                       # Trained ML model files (.pkl / .pth)
│
├── 📁 notebooks/                    # Jupyter notebooks for model training
│   ├── Crop_Recommendation_Model.ipynb
│   ├── Crop_data_prep.ipynb
│   ├── Final_recommendationdata_creation.ipynb
│   └── plant-disease-classification-resnet-99-2.ipynb
│
├── 📁 Data-raw/                     # Original raw datasets
├── 📁 Data-processed/               # Cleaned datasets used by the app
├── 📁 Report/                       # Capstone project report
├── 📁 video-platform/               # Bonus: YouTube-like video platform (HTML/JS/Python)
│
└── requirements.txt                 # Python dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- pip

### Install Dependencies

```bash
pip install -r requirements.txt
pip install flask torch torchvision pillow markupsafe
```

### Run the App

```bash
cd app
python app.py
```

Then open **http://localhost:5000** in your browser.

---

## 🔬 Disease Detection — 38 Supported Classes

The ResNet9 model can detect diseases across **14 plant species**:

> Apple · Blueberry · Cherry · Corn · Grape · Orange · Peach · Bell Pepper · Potato · Raspberry · Soybean · Squash · Strawberry · Tomato

Including healthy variants — **38 classes total**, trained at **99% accuracy**.

---

## 📊 Data Sources

| Dataset | Description |
|---|---|
| `crop_recommendation.csv` | Soil + climate features labeled with crop type |
| `fertilizer.csv` | Ideal NPK ratios per crop |
| `MergeFileCrop.csv` | Merged crop data for training |
| `raw_districtwise_yield_data.csv` | District-wise historical crop yield data |

---

## 📁 Bonus: Video Platform

A standalone YouTube-like video platform is included in [`video-platform/`](./video-platform/).

Built with **HTML5, CSS3, JavaScript** and a lightweight Python server — features a dark UI, category filtering, search, and infinite scroll.

```bash
cd video-platform
python server.py
# → http://localhost:8080
```

---

## 👤 Author

**Anirudha Gadekar**
Final Year Capstone Project — 2025

---

<div align="center">

Built with 🌱 for sustainable agriculture &nbsp;|&nbsp; Powered by PyTorch & scikit-learn

</div>
