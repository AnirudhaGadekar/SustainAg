# Importing essential libraries and modules

from flask import Flask, render_template, request, redirect, jsonify
from markupsafe import Markup
import numpy as np
import pandas as pd
from utils.disease import disease_dic
from utils.fertilizer import fertilizer_dic
import requests
import config
import pickle
import io
import torch
from torchvision import transforms
from PIL import Image
from utils.model import ResNet9
import warnings

warnings.filterwarnings('ignore')

# --------------------------------------------------
# 🧠 Loading plant disease classification model
# --------------------------------------------------

disease_classes = ['Apple___Apple_scab',
                   'Apple___Black_rot',
                   'Apple___Cedar_apple_rust',
                   'Apple___healthy',
                   'Blueberry___healthy',
                   'Cherry_(including_sour)___Powdery_mildew',
                   'Cherry_(including_sour)___healthy',
                   'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
                   'Corn_(maize)___Common_rust_',
                   'Corn_(maize)___Northern_Leaf_Blight',
                   'Corn_(maize)___healthy',
                   'Grape___Black_rot',
                   'Grape___Esca_(Black_Measles)',
                   'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
                   'Grape___healthy',
                   'Orange___Haunglongbing_(Citrus_greening)',
                   'Peach___Bacterial_spot',
                   'Peach___healthy',
                   'Pepper,_bell___Bacterial_spot',
                   'Pepper,_bell___healthy',
                   'Potato___Early_blight',
                   'Potato___Late_blight',
                   'Potato___healthy',
                   'Raspberry___healthy',
                   'Soybean___healthy',
                   'Squash___Powdery_mildew',
                   'Strawberry___Leaf_scorch',
                   'Strawberry___healthy',
                   'Tomato___Bacterial_spot',
                   'Tomato___Early_blight',
                   'Tomato___Late_blight',
                   'Tomato___Leaf_Mold',
                   'Tomato___Septoria_leaf_spot',
                   'Tomato___Spider_mites Two-spotted_spider_mite',
                   'Tomato___Target_Spot',
                   'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
                   'Tomato___Tomato_mosaic_virus',
                   'Tomato___healthy']

disease_model_path = 'models/plant_disease_model.pth'
disease_model = ResNet9(3, len(disease_classes))
disease_model.load_state_dict(torch.load(
    disease_model_path, map_location=torch.device('cpu')))
disease_model.eval()

# --------------------------------------------------
# 🌾 Loading crop recommendation model
# --------------------------------------------------

try:
    crop_recommendation_model_path = 'models/RandomForest.pkl'
    crop_recommendation_model = pickle.load(
        open(crop_recommendation_model_path, 'rb'))
except Exception as e:
    print("⚠️ Could not load RandomForest model — skipping for now:", e)
    crop_recommendation_model = None

# --------------------------------------------------
# ☁️ Weather (Static fallback)
# --------------------------------------------------

def weather_fetch(city_name=None):
    """
    Static mode: returns fixed weather values instead of calling the API.
    Use this for local/offline testing.
    """
    temperature = 26.5  # °C
    humidity = 70       # %
    print(f"🌤️ Using static weather: {temperature}°C, {humidity}% humidity")
    return temperature, humidity

# --------------------------------------------------
# 🍃 Image Prediction (Disease Detection)
# --------------------------------------------------

def predict_image(img, model=disease_model):
    """
    Transforms image to tensor and predicts disease label
    :params: image
    :return: prediction (string)
    """
    transform = transforms.Compose([
        transforms.Resize(256),
        transforms.ToTensor(),
    ])
    image = Image.open(io.BytesIO(img))
    img_t = transform(image)
    img_u = torch.unsqueeze(img_t, 0)

    # Get predictions from model
    yb = model(img_u)
    _, preds = torch.max(yb, dim=1)
    prediction = disease_classes[preds[0].item()]
    return prediction

# --------------------------------------------------
# 🚀 Flask App Initialization
# --------------------------------------------------

app = Flask(__name__)

# --------------------------------------------------
# 🌱 ROUTES
# --------------------------------------------------

@app.route('/')
def home():
    title = 'SustainAg - Home'
    return render_template('index.html', title=title)

# Crop Recommendation
@app.route('/crop-recommend')
def crop_recommend():
    title = 'SustainAg - Crop Recommendation'
    return render_template('crop.html', title=title)

# Fertilizer Recommendation
@app.route('/fertilizer')
def fertilizer_recommendation():
    title = 'SustainAg - Fertilizer Suggestion'
    return render_template('fertilizer.html', title=title)

# Crop Prediction
@app.route('/crop-predict', methods=['POST'])
def crop_prediction():
    title = 'SustainAg - Crop Recommendation'
    if request.method == 'POST':
        N = int(request.form['nitrogen'])
        P = int(request.form['phosphorous'])
        K = int(request.form['pottasium'])
        ph = float(request.form['ph'])
        rainfall = float(request.form['rainfall'])
        city = request.form.get("city")

        if weather_fetch(city) is not None and crop_recommendation_model:
            temperature, humidity = weather_fetch(city)
            data = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
            my_prediction = crop_recommendation_model.predict(data)
            final_prediction = my_prediction[0]

            return render_template('crop-result.html', prediction=final_prediction, title=title)
        else:
            return render_template('try_again.html', title=title)

# Fertilizer Prediction
@app.route('/fertilizer-predict', methods=['POST'])
def fert_recommend():
    title = 'SustainAg - Fertilizer Suggestion'
    crop_name = str(request.form['cropname'])
    N = int(request.form['nitrogen'])
    P = int(request.form['phosphorous'])
    K = int(request.form['pottasium'])

    df = pd.read_csv('Data-processed/fertilizer.csv')
    nr = df[df['Crop'] == crop_name]['N'].iloc[0]
    pr = df[df['Crop'] == crop_name]['P'].iloc[0]
    kr = df[df['Crop'] == crop_name]['K'].iloc[0]

    n = nr - N
    p = pr - P
    k = kr - K

    temp = {abs(n): "N", abs(p): "P", abs(k): "K"}
    max_value = temp[max(temp.keys())]
    if max_value == "N":
        key = 'NHigh' if n < 0 else 'Nlow'
    elif max_value == "P":
        key = 'PHigh' if p < 0 else 'Plow'
    else:
        key = 'KHigh' if k < 0 else 'Klow'

    response = Markup(str(fertilizer_dic[key]))
    return render_template('fertilizer-result.html', recommendation=response, title=title)

# Disease Detection
@app.route('/disease-predict', methods=['GET', 'POST'])
def disease_prediction():
    title = 'SustainAg - Disease Detection'

    if request.method == 'POST':
        if 'file' not in request.files:
            return redirect(request.url)
        file = request.files.get('file')
        if not file:
            return render_template('disease.html', title=title)
        try:
            img = file.read()
            prediction = predict_image(img)
            prediction = Markup(str(disease_dic[prediction]))
            return render_template('disease-result.html', prediction=prediction, title=title)
        except Exception as e:
            print("⚠️ Disease prediction error:", e)
            return render_template('try_again.html', title=title)

    return render_template('disease.html', title=title)

# --------------------------------------------------
# Run the Flask app
# --------------------------------------------------

if __name__ == '__main__':
    app.run(debug=False)
