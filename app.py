from flask import Flask, render_template,request,redirect,send_from_directory,url_for,session
import numpy as np
import json
import uuid
import tensorflow as tf

app = Flask(__name__)
app.secret_key = 'phasal_plant_disease_2026'

model = tf.keras.models.load_model(r"models\plant_disease_recog_model_pwp.keras")

# Load translations
with open("translations.json", 'r', encoding='utf-8') as f:
    translations = json.load(f)

SUPPORTED_LANGUAGES = ['en', 'hi', 'ta', 'te', 'kn', 'ml', 'mr', 'gu', 'bn', 'pa']

label = ['Apple___Apple_scab',
 'Apple___Black_rot',
 'Apple___Cedar_apple_rust',
 'Apple___healthy',
 'Background_without_leaves',
 'Blueberry___healthy',
 'Cherry___Powdery_mildew',
 'Cherry___healthy',
 'Corn___Cercospora_leaf_spot Gray_leaf_spot',
 'Corn___Common_rust',
 'Corn___Northern_Leaf_Blight',
 'Corn___healthy',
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

with open("plant_disease.json",'r') as file:
    plant_disease = json.load(file)

# print(plant_disease[4])

def get_current_language():
    """Get current language from session or default to English"""
    lang = session.get('language', 'en')
    if lang not in SUPPORTED_LANGUAGES:
        lang = 'en'
    return lang

def get_translations(lang):
    """Get translations for the given language"""
    if lang not in translations:
        lang = 'en'
    return translations[lang]

def extract_features(image):
    """Extract features from image for model prediction"""
    image = tf.keras.utils.load_img(image, target_size=(160, 160))
    feature = tf.keras.utils.img_to_array(image)
    feature = np.array([feature])
    return feature

def model_predict(image):
    """Predict plant disease from image"""
    img = extract_features(image)
    prediction = model.predict(img)
    prediction_label = plant_disease[prediction.argmax()]
    return prediction_label

@app.route('/')
def home():
    """Home page"""
    lang = get_current_language()
    trans = get_translations(lang)
    return render_template('home.html', 
                         translations=trans, 
                         current_lang=lang, 
                         all_languages=SUPPORTED_LANGUAGES)

@app.route('/scan')
def scan():
    """Scan page for plant disease detection"""
    lang = get_current_language()
    trans = get_translations(lang)
    return render_template('scan.html', 
                         translations=trans, 
                         current_lang=lang, 
                         all_languages=SUPPORTED_LANGUAGES)

@app.route('/predict', methods=['POST'])
def predict():
    """Handle image upload and prediction"""
    try:
        if 'image' not in request.files:
            return {'success': False, 'message': 'No file provided'}, 400
        
        file = request.files['image']
        if file.filename == '':
            return {'success': False, 'message': 'No file selected'}, 400
        
        if not file.filename.lower().endswith(('.jpg', '.jpeg', '.png')):
            return {'success': False, 'message': 'Invalid file type'}, 400
        
        # Save uploaded image
        temp_name = f"uploadimages/temp_{uuid.uuid4().hex}"
        file_path = f'{temp_name}_{file.filename}'
        file.save(file_path)
        
        # Make prediction
        prediction = model_predict(file_path)
        
        # Store result in session for result page
        from datetime import datetime
        
        result = {
            'disease_name': prediction['name'],
            'cause': prediction['cause'],
            'solution': prediction['cure'],
            'confidence': 0.95,
            'severity': 'Medium',
            'severity_description': 'Requires immediate attention and treatment.',
            'treatments': [
                'Apply fungicide spray on affected leaves',
                'Remove infected leaves and dispose carefully',
                'Ensure proper air circulation',
                'Avoid overhead watering'
            ],
            'prevention_tips': [
                'Maintain proper plant spacing',
                'Regular monitoring of plant health',
                'Use disease-resistant varieties',
                'Follow crop rotation practices'
            ],
            'image_path': f'/{file_path}',
            'scan_date': datetime.now().strftime('%B %d, %Y at %I:%M %p')
        }
        
        # Store in session
        session['prediction_result'] = result
        
        # Return JSON response with redirect URL
        return {'success': True, 'redirectUrl': '/result'}, 200
    
    except Exception as e:
        print(f"Error during prediction: {str(e)}")
        return {'success': False, 'message': 'Error processing image'}, 500

@app.route('/upload/', methods=['POST'])
def upload_old():
    """Backward compatibility route for old /upload/ endpoint"""
    return predict()

@app.route('/advisory')
def advisory():
    """Advisory page with farming tips"""
    lang = get_current_language()
    trans = get_translations(lang)
    
    return render_template('advisory.html',
                         translations=trans,
                         current_lang=lang,
                         all_languages=SUPPORTED_LANGUAGES)

@app.route('/result')
def result():
    """Display prediction result"""
    lang = get_current_language()
    trans = get_translations(lang)
    
    # Get result from session
    result_data = session.get('prediction_result')
    
    if not result_data:
        return redirect('/scan')
    
    return render_template('result.html',
                         result=result_data,
                         image_path=result_data.get('image_path'),
                         scan_date=result_data.get('scan_date'),
                         translations=trans,
                         current_lang=lang,
                         all_languages=SUPPORTED_LANGUAGES)

@app.route('/set-language/<lang>')
def set_language(lang):
    """Set the user's language preference"""
    if lang in SUPPORTED_LANGUAGES:
        session['language'] = lang
    return redirect(request.referrer or '/')

@app.route('/api/get-translations')
def api_get_translations():
    """API endpoint to get current language translations as JSON"""
    lang = get_current_language()
    trans = get_translations(lang)
    return {
        'language': lang,
        'translations': trans
    }

@app.route('/uploadimages/<path:filename>')
def uploaded_images(filename):
    """Serve uploaded images"""
    return send_from_directory('./uploadimages', filename)
        
    
if __name__ == "__main__":
    app.run(debug=True)