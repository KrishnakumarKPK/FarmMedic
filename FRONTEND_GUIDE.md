# FarmMedic - Plant Disease Recognition System

A farmer-friendly Flask web application for detecting plant diseases using AI-powered image recognition.

## 📋 Project Overview

FarmMedic helps farmers identify plant diseases instantly by uploading leaf images. The system provides:
- **Disease Detection**: AI-powered identification of plant diseases
- **Multi-Language Support**: Available in 10 Indian languages
- **Farming Advisory**: Expert tips on irrigation, fertilizers, and disease prevention
- **Scan History**: Track previous disease scans
- **Mobile-Friendly**: Works perfectly on smartphones for field-based scanning

## 📂 Project Structure

```
Plant-Disease-Recognition-System/
├── templates/
│   ├── base.html          # Base template with common layout
│   ├── navbar.html        # Navigation bar component
│   ├── home.html          # Home page
│   ├── scan.html          # Image upload page
│   ├── result.html        # Disease analysis results
│   ├── history.html       # Previous scans history
│   └── advisory.html      # Farming advisory & tips
│
├── static/
│   ├── css/
│   │   └── style.css      # Complete styling (green theme)
│   ├── js/
│   │   └── script.js      # JavaScript functionality
│   ├── images/            # Image assets
│   └── uploaded_images/   # User uploaded files
│
├── models/
│   └── plant_disease_recog_model_pwp.keras  # ML Model
│
├── app.py                 # Flask application
├── plant_disease.json     # Disease database
├── translations.json      # Multi-language support
└── requirements.txt       # Python dependencies
```

## 🎨 Features

### 1. **Home Page** (`/`)
- Welcome page with feature highlights
- Quick start buttons to scan or get advice
- How-it-works section
- Features showcase

### 2. **Scan Page** (`/scan`)
- Image upload interface
- Camera capture support
- Gallery selection
- Image preview before upload
- Drag-and-drop support
- Tips sidebar with best practices

### 3. **Result Page** (`/predict`)
- Disease name with confidence score
- Cause of the disease
- Treatment solutions
- Severity level indicator
- Prevention tips
- Text-to-speech functionality
- Share and download options

### 4. **History Page** (`/history`)
- Previous scan records
- Search functionality
- Filter options
- View details of past scans

### 5. **Advisory Page** (`/advisory`)
- Irrigation tips
- Fertilizer guidance
- Disease prevention strategies
- Seasonal recommendations

### 6. **Multi-Language Support**
- English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Bengali, Punjabi
- Language selector in navbar
- Language preference saved in session

## 🚀 Installation & Setup

### 1. **Clone or Extract Project**
```bash
cd Plant-Disease-Recognition-System-main
```

### 2. **Create Virtual Environment**
```bash
python -m venv .venv
.venv\Scripts\Activate.ps1  # On Windows PowerShell
```

### 3. **Install Dependencies**
```bash
pip install -r requirements.txt
```

Or manually install:
```bash
pip install flask tensorflow numpy pillow
```

### 4. **Run the Application**
```bash
python app.py
```

Visit: `http://127.0.0.1:5000`

## 📱 Usage Guide

### **For Farmers:**

1. **Home Page**: Understand what FarmMedic can do
2. **Click "Start Scanning"**: Go to the scan page
3. **Take/Upload Image**: 
   - Use phone camera to capture leaf photo
   - Or select from gallery
   - Or drag-drop the image
4. **Click "Analyze Image"**: Wait for AI analysis
5. **View Results**: Get disease name, cause, and solutions
6. **Read Aloud**: Click speaker icon to hear results
7. **Get Advice**: Visit Advisory page for tips

### **Best Practices for Scanning:**

✅ **Do:**
- Take photos in natural daylight
- Focus on affected leaf areas
- Include entire leaf in frame
- Keep background simple
- Ensure image is sharp and clear

❌ **Don't:**
- Use blurry images
- Include multiple leaves
- Use artificial lighting
- Crop leaf parts
- Take photos in shadow

## 🛠 Technical Details

### **Frontend Technologies:**
- HTML5 for structure
- CSS3 for styling (Green agriculture theme)
- JavaScript for interactivity
- Bootstrap Icons for icons
- No external frameworks (Pure Flask + Jinja)

### **Backend Technologies:**
- Flask for web framework
- TensorFlow/Keras for ML model
- Python for backend logic
- Session management for language preference

### **CSS Features:**
- Responsive grid layouts
- Smooth animations and transitions
- Green color theme (#27ae60, #2ecc71)
- Mobile-friendly design
- Card-based UI components

### **JavaScript Features:**
- Image preview functionality
- Drag-and-drop support
- Mobile camera integration
- Text-to-speech synthesis
- Local storage for preferences
- Tab switching for advisory
- Search and filter capabilities

## 📊 Disease Database

The `plant_disease.json` contains:
```json
{
  "disease_identifier": {
    "name": "Disease Name",
    "cause": "Disease causative factors",
    "cure": "Treatment and solutions"
  }
}
```

## 🔐 Security Considerations

- File type validation (JPG, PNG only)
- File size limits should be added
- CSRF protection with session tokens
- Input sanitization for form data
- SQL injection prevention (if database used)

## 📈 Future Enhancements

- Database integration for scan history
- User authentication system
- Mobile app (Flutter/React Native)
- Real-time farming market prices
- Pest identification
- Crop yield prediction
- Weather integration
- Video consultation with experts

## 🌐 Supported Languages

1. English (EN)
2. Hindi - हिन्दी (HI)
3. Tamil - தமிழ் (TA)
4. Telugu - తెలుగు (TE)
5. Kannada - ಕನ್ನಡ (KN)
6. Malayalam - മലയാളം (ML)
7. Marathi - मराठी (MR)
8. Gujarati - ગુજરાતી (GU)
9. Bengali - বাংলা (BN)
10. Punjabi - ਪੰਜਾਬੀ (PA)

## 📝 Routes Overview

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page |
| `/scan` | GET | Scan upload page |
| `/predict` | POST | Handle image upload & prediction |
| `/history` | GET | View scan history |
| `/advisory` | GET | Farming advisory page |
| `/set-language/<lang>` | GET | Set language preference |
| `/uploadimages/<filename>` | GET | Serve uploaded images |

## 🎯 Color Scheme

- **Primary Green**: #27ae60 (Main theme)
- **Dark Green**: #229954 (Hover states)
- **Light Green**: #82e0aa (Accents)
- **Secondary Orange**: #e67e22 (Secondary actions)
- **Danger Red**: #e74c3c (Error states)
- **Background Light**: #f8f9fa
- **Text Dark**: #2c3e50
- **Text Light**: #7f8c8d

## 📦 Dependencies

```
Flask>=2.0.0
TensorFlow>=2.10.0
numpy>=1.20.0
pillow>=8.0.0
```

## 🐛 Troubleshooting

### Model Loading Issue
**Error**: `ModuleNotFoundError: No module named 'tensorflow'`
**Solution**: 
```bash
pip install tensorflow
```

### Image Not Displaying
**Solution**: Ensure `uploadimages/` directory exists:
```bash
mkdir uploadimages
```

### Language Not Changing
**Solution**: Clear browser cache and cookies, then refresh page

### Camera Not Working
**Solution**: 
- Ensure HTTPS connection (required for camera)
- Grant camera permissions in browser
- Works best on modern mobile browsers

## 📞 Support & Contact

For issues or suggestions:
1. Check the console for error messages
2. Review Flask logs
3. Verify all dependencies are installed
4. Ensure model file exists and is not corrupted

## 📄 License

This project is built for agricultural innovation and farmer support.

## 🙏 Credits

Built with ❤️ for Indian farmers using Flask, TensorFlow, and modern web technologies.

---

**AgroCare AI - Protecting Crops, Supporting Farmers** 🌾🤖
