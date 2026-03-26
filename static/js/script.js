// ============================================
// FARMMEDIC - ENHANCED JAVASCRIPT
// Modern UI with Micro-Interactions
// ============================================

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeGlobalFeatures();
    initializePageSpecificFeatures();
    setupScrollAnimations();
    setupPageTransitions();
});

// ============================================
// ADVISORY PAGE - TAB FUNCTIONALITY
// ============================================

function initializeAdvisoryTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length === 0) return;

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Set first tab as active by default
    if (tabBtns.length > 0) {
        tabBtns[0].classList.add('active');
        const firstTabId = tabBtns[0].getAttribute('data-tab');
        if (firstTabId) {
            document.getElementById(firstTabId).classList.add('active');
        }
    }
}

// Initialize tabs when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAdvisoryTabs);
} else {
    initializeAdvisoryTabs();
}

// ============================================
// GLOBAL FEATURES
// ============================================

function initializeGlobalFeatures() {
    // Mobile Menu Toggle with smooth animation
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            const isActive = navMenu.classList.toggle('active');
            
            // Hamburger animation
            mobileMenuToggle.classList.toggle('open');
        });
    }

    // Language preference storage
    const currentLang = localStorage.getItem('preferredLanguage') || 'en';
    updateLanguageDisplay(currentLang);

    // Language Selector Toggle
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');

    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });

        // Close dropdown when a language is selected
        const langOptions = document.querySelectorAll('.lang-option');
        langOptions.forEach(option => {
            option.addEventListener('click', function() {
                langDropdown.classList.remove('active');
            });
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (langDropdown && langBtn && !langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
            langDropdown.classList.remove('active');
        }
    });
}

// Update language display
function updateLanguageDisplay(lang) {
    const languageNames = {
        'en': 'EN',
        'hi': 'हिन्दी',
        'ta': 'தமிழ்',
        'te': 'తెలుగు',
        'kn': 'ಕನ್ನಡ',
        'ml': 'മലയാളം'
    };
    
    const currentLangDisplay = document.getElementById('currentLang');
    if (currentLangDisplay) {
        currentLangDisplay.textContent = languageNames[lang] || lang.toUpperCase();
    }
}

// Save language preference
function saveLanguagePref(lang) {
    localStorage.setItem('preferredLanguage', lang);
    updateLanguageDisplay(lang);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.feature-card, .step-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ============================================
// PAGE SCROLL EFFECTS
// ============================================

function setupPageTransitions() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            if (navbar && !navbar.classList.contains('scrolled')) {
                navbar.classList.add('scrolled');
            }
        } else {
            if (navbar) {
                navbar.classList.remove('scrolled');
            }
        }
    }, { passive: true });
}

// ============================================
// BUTTON HOVER EFFECTS
// ============================================

document.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn');
    if (btn) {
        // Ripple effect
        createRipple(e, btn);
    }
});

function createRipple(event, element) {
    const circle = document.createElement('span');
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = event.clientX - element.getBoundingClientRect().left - radius + 'px';
    circle.style.top = event.clientY - element.getBoundingClientRect().top - radius + 'px';
    circle.classList.add('ripple');

    const ripple = element.querySelector('.ripple');
    if (ripple) {
        ripple.remove();
    }

    element.appendChild(circle);
}

// ============================================
// FORM ENHANCEMENTS
// ============================================

function initializePageSpecificFeatures() {
    const uploadForm = document.getElementById('uploadForm');
    const imageInput = document.getElementById('imageInput');
    const uploadBox = document.getElementById('uploadBox');
    const previewSection = document.getElementById('previewSection');
    const quickOptions = document.getElementById('quickOptions');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const previewImg = document.getElementById('previewImg');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    const statusSuccess = document.getElementById('statusSuccess');
    const statusError = document.getElementById('statusError');
    const removeImage = document.getElementById('removeImage');

    if (!uploadForm) return;

    // ============================================
    // DRAG AND DROP
    // ============================================

    uploadBox.addEventListener('click', () => {
        imageInput.click();
    });

    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.style.borderColor = '#FF9800';
        uploadBox.style.backgroundColor = 'rgba(255, 152, 0, 0.05)';
    });

    uploadBox.addEventListener('dragleave', () => {
        uploadBox.style.borderColor = '#2E7D32';
        uploadBox.style.backgroundColor = 'linear-gradient(135deg, rgba(46, 125, 50, 0.05), rgba(102, 187, 106, 0.05))';
    });

    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadBox.style.borderColor = '#2E7D32';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            imageInput.files = files;
            handleFileSelect();
        }
    });

    // ============================================
    // FILE INPUT CHANGE
    // ============================================

    imageInput.addEventListener('change', handleFileSelect);

    function handleFileSelect() {
        const file = imageInput.files[0];
        
        if (!file) return;

        // Validate file
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            showError('Please upload a valid image file (JPG, PNG, WebP)');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            showError('File size must be less than 10MB');
            return;
        }

        // Display preview with animation
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImg.src = e.target.result;
            fileName.textContent = file.name;
            fileSize.textContent = 'Size: ' + formatFileSize(file.size);
            
            // Show preview section with animation
            quickOptions.style.display = 'none';
            previewSection.style.display = 'grid';
            uploadBox.style.display = 'none';
            
            // Enable analyze button
            analyzeBtn.disabled = false;
            analyzeBtn.title = 'Click to analyze the image';
            
            // Show success status
            statusSuccess.style.display = 'inline-flex';
            statusError.style.display = 'none';
            
            // Trigger animation
            previewSection.style.animation = 'fadeInUp 0.4s ease-out';
        };
        reader.readAsDataURL(file);
    }

    // ============================================
    // REMOVE IMAGE
    // ============================================

    if (removeImage) {
        removeImage.addEventListener('click', () => {
            imageInput.value = '';
            previewSection.style.display = 'none';
            uploadBox.style.display = 'flex';
            quickOptions.style.display = 'block';
            analyzeBtn.disabled = true;
            analyzeBtn.title = 'Please select an image first';
        });
    }

    // ============================================
    // GALLERY INPUT
    // ============================================

    const galleryInput = document.getElementById('galleryInput');
    if (galleryInput) {
        galleryInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                imageInput.files = e.target.files;
                handleFileSelect();
            }
        });
    }

    // ============================================
    // FORM SUBMISSION
    // ============================================

    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!imageInput.files.length) {
            showError('Please select an image');
            return;
        }

        // Show loading state
        showLoadingAnimation();
        analyzeBtn.disabled = true;

        const formData = new FormData(uploadForm);

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Success animation
                showSuccessAnimation();
                
                // Redirect to results page
                setTimeout(() => {
                    window.location.href = data.redirectUrl;
                }, 1000);
            } else {
                throw new Error(data.message || 'Upload failed');
            }
        } catch (error) {
            hideLoadingAnimation();
            showError(error.message || 'Error processing image. Please try again.');
            analyzeBtn.disabled = false;
        }
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

function showError(message) {
    const errorMsg = document.getElementById('errorMsg');
    const statusError = document.getElementById('statusError');
    
    if (errorMsg) {
        errorMsg.textContent = message;
    }
    if (statusError) {
        statusError.style.display = 'inline-flex';
    }

    // Show toast notification
    showToast(message, 'error');
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'error' ? '#e74c3c' : type === 'success' ? '#2ecc71' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInUp 0.3s ease-out;
        max-width: 300px;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease-out forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// LOADING ANIMATIONS
// ============================================

function showLoadingAnimation() {
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div class="spinner"></div>
            <h3 style="margin-top: 1rem; color: #2E7D32; font-weight: 700;">Analyzing Image...</h3>
            <p style="color: #6B7280; font-size: 0.9rem; margin-top: 0.5rem;">Using AI to detect plant diseases</p>
        </div>
    `;
    document.body.appendChild(overlay);
    
    // Prevent scroll
    document.body.style.overflow = 'hidden';
}

function hideLoadingAnimation() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => {
            overlay.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

function showSuccessAnimation() {
    const overlay = document.createElement('div');
    overlay.id = 'successOverlay';
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div style="font-size: 3rem; animation: bounce 0.6s ease-out;">✅</div>
            <h3 style="margin-top: 1rem; color: #2ecc71; font-weight: 700;">Analysis Complete!</h3>
            <p style="color: #6B7280; font-size: 0.9rem; margin-top: 0.5rem;">Redirecting to results...</p>
        </div>
    `;
    document.body.appendChild(overlay);
}

// ============================================
// RESULT PAGE - SHARE & DOWNLOAD FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Share Result Button
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            const diseaseName = document.querySelector('.disease-name')?.textContent || 'Unknown Disease';
            const confidence = document.querySelector('.confidence-text strong')?.textContent || 'N/A';
            const severity = document.querySelector('.severity-level')?.textContent || 'N/A';
            
            const shareText = `I just used FarmMedic to scan my plant leaf and got the following results:

🌿 Disease Detected: ${diseaseName}
📊 Confidence: ${confidence}
⚠️ Severity: ${severity}

Try FarmMedic for free plant disease detection! https://farmmedic.local`;
            
            // Try Web Share API first
            if (navigator.share) {
                navigator.share({
                    title: 'FarmMedic Analysis Result',
                    text: shareText,
                }).catch(err => console.log('Share error:', err));
            } else {
                // Fallback: Show sharing options
                showShareOptions(shareText, diseaseName);
            }
        });
    }

    // Download Report Button - PDF with Preview
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            const diseaseName = document.querySelector('.disease-name')?.textContent || 'Unknown';
            const confidence = document.querySelector('.confidence-text strong')?.textContent || 'N/A';
            const cause = document.querySelector('.cause-card .card-content')?.textContent || 'N/A';
            const solution = document.querySelector('.solution-card .card-content')?.textContent || 'N/A';
            const severity = document.querySelector('.severity-level')?.textContent || 'N/A';
            const severityDesc = document.querySelector('.severity-card .card-content')?.textContent || 'N/A';
            
            // Get the scanned image
            const scannedImg = document.querySelector('.result-image')?.src || '';
            
            // Collect treatments
            const treatments = [];
            document.querySelectorAll('.treatment-list li').forEach(item => {
                treatments.push(item.textContent.trim());
            });
            
            // Collect prevention tips
            const preventionTips = [];
            document.querySelectorAll('.prevention-list li').forEach(item => {
                preventionTips.push(item.textContent.trim());
            });
            
            const scanDate = document.querySelector('.image-meta')?.textContent || 'N/A';
            
            // Create HTML content for PDF with image
            const htmlContent = `
                <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px;">
                    <h1 style="color: #2E7D32; text-align: center; margin-bottom: 30px; font-size: 2rem;">
                        FarmMedic - Plant Disease Analysis Report
                    </h1>
                    
                    <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #2E7D32;">
                        <p style="margin: 5px 0;"><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
                        <p style="margin: 5px 0;"><strong>Analysis Date:</strong> ${scanDate}</p>
                    </div>
                    
                    ${scannedImg ? `
                    <div style="text-align: center; margin-bottom: 30px; page-break-inside: avoid;">
                        <h3 style="color: #2E7D32; margin-bottom: 10px;">Scanned Leaf Image</h3>
                        <img src="${scannedImg}" style="max-width: 100%; max-height: 300px; border-radius: 8px; border: 2px solid #2E7D32;">
                    </div>
                    ` : ''}
                    
                    <h2 style="color: #2E7D32; border-bottom: 3px solid #2E7D32; padding-bottom: 10px; margin-top: 30px; font-size: 1.3rem;">
                        Disease Detection Results
                    </h2>
                    
                    <div style="margin: 15px 0; background-color: #f9f9f9; padding: 15px; border-radius: 6px;">
                        <p style="margin: 8px 0;"><strong>Disease Name:</strong> ${diseaseName}</p>
                        <p style="margin: 8px 0;"><strong>Confidence Level:</strong> ${confidence}</p>
                        <p style="margin: 8px 0;"><strong>Severity Level:</strong> ${severity}</p>
                        <p style="margin: 8px 0;"><strong>Description:</strong> ${severityDesc}</p>
                    </div>
                    
                    <h2 style="color: #2E7D32; border-bottom: 3px solid #2E7D32; padding-bottom: 10px; margin-top: 30px; font-size: 1.3rem;">
                        Cause
                    </h2>
                    <p style="line-height: 1.6; margin: 15px 0;">${cause}</p>
                    
                    <h2 style="color: #2E7D32; border-bottom: 3px solid #2E7D32; padding-bottom: 10px; margin-top: 30px; font-size: 1.3rem;">
                        Recommended Solution
                    </h2>
                    <p style="line-height: 1.6; margin: 15px 0;">${solution}</p>
                    
                    <h2 style="color: #2E7D32; border-bottom: 3px solid #2E7D32; padding-bottom: 10px; margin-top: 30px; font-size: 1.3rem;">
                        Treatment Recommendations
                    </h2>
                    <ul style="margin: 15px 0; padding-left: 20px;">
                        ${treatments.length > 0 ? treatments.map(t => `<li style="margin: 5px 0; line-height: 1.6;">${t}</li>`).join('') : '<li>No specific treatments listed</li>'}
                    </ul>
                    
                    <h2 style="color: #2E7D32; border-bottom: 3px solid #2E7D32; padding-bottom: 10px; margin-top: 30px; font-size: 1.3rem;">
                        Prevention Tips
                    </h2>
                    <ul style="margin: 15px 0; padding-left: 20px;">
                        ${preventionTips.length > 0 ? preventionTips.map(tip => `<li style="margin: 5px 0; line-height: 1.6;">${tip}</li>`).join('') : '<li>No prevention tips listed</li>'}
                    </ul>
                    
                    <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin-top: 30px; border-left: 4px solid #ff9800; page-break-inside: avoid;">
                        <strong style="color: #856404;">⚠️ Disclaimer:</strong> 
                        <p style="margin: 10px 0 0 0; color: #856404; line-height: 1.6;">This analysis is provided for informational purposes only. For professional agricultural advice, please consult with a local agronomist or plant specialist.</p>
                    </div>
                    
                    <p style="text-align: center; margin-top: 40px; color: #999; font-size: 11px; border-top: 1px solid #ddd; padding-top: 20px;">
                        Generated by FarmMedic AI System | © 2026 FarmMedic | www.farmmedic.local
                    </p>
                </div>
            `;
            
            // Show preview modal
            showPDFPreview(htmlContent, diseaseName);
        });
    }
});

// ============================================
// PDF PREVIEW MODAL
// ============================================

function showPDFPreview(htmlContent, diseaseName) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 20px;
    `;
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 12px; width: 100%; max-width: 800px; height: 85vh; display: flex; flex-direction: column; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <!-- Header -->
            <div style="padding: 1.5rem; border-bottom: 1px solid #e0e0e0; display: flex; justify-content: space-between; align-items: center;">
                <h2 style="margin: 0; color: #2E7D32; font-size: 1.2rem;">
                    <i class="bi bi-file-pdf"></i> PDF Preview
                </h2>
                <button onclick="this.closest('div').parentElement.remove();" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #999;">
                    ✕
                </button>
            </div>
            
            <!-- Preview Content -->
            <div id="pdfPreviewContent" style="flex: 1; overflow-y: auto; padding: 2rem; background: #f5f5f5;">
                <div style="background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    ${htmlContent}
                </div>
            </div>
            
            <!-- Footer with Actions -->
            <div style="padding: 1.5rem; border-top: 1px solid #e0e0e0; display: flex; gap: 1rem; justify-content: flex-end;">
                <button onclick="this.closest('div').parentElement.remove();" style="padding: 0.8rem 1.5rem; background: #f0f0f0; color: #333; border: none; border-radius: 6px; cursor: pointer; font-weight: 500; font-size: 1rem;">
                    Close
                </button>
                <button id="confirmDownloadBtn" onclick="downloadPDFFromPreview('${diseaseName}');" style="padding: 0.8rem 1.5rem; background: #2E7D32; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="bi bi-download"></i> Download PDF
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function downloadPDFFromPreview(diseaseName) {
    const previewContent = document.querySelector('#pdfPreviewContent div:first-child');
    
    if (!previewContent) return;
    
    const opt = {
        margin: 10,
        filename: `FarmMedic_Report_${diseaseName.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    // Close preview modal
    document.querySelector('[style*="position: fixed"][style*="z-index: 9999"]').remove();
    
    // Generate and download PDF
    html2pdf().set(opt).from(previewContent).save();
    
    showToast('Report downloaded successfully!', 'success');
}

// ============================================
// SHARE OPTIONS MODAL
// ============================================

function showShareOptions(shareText, diseaseName) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    
    const shareUrl = encodeURIComponent(shareText);
    const whatsappUrl = `https://wa.me/?text=${shareUrl}`;
    const emailBody = encodeURIComponent(shareText);
    const emailUrl = `mailto:?subject=FarmMedic%20Analysis%20Result%20-%20${diseaseName}&body=${emailBody}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${shareUrl}`;
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 12px; padding: 2rem; max-width: 400px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
            <h2 style="color: #2E7D32; margin-bottom: 1.5rem; font-size: 1.3rem;">
                <i class="bi bi-share"></i> Share Result
            </h2>
            
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <a href="${whatsappUrl}" target="_blank" style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #25D366; color: white; text-decoration: none; border-radius: 8px; font-weight: 500; transition: all 0.3s;">
                    <i class="bi bi-chat-dots" style="font-size: 1.3rem;"></i>
                    <span>Share on WhatsApp</span>
                </a>
                
                <a href="${twitterUrl}" target="_blank" style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #1DA1F2; color: white; text-decoration: none; border-radius: 8px; font-weight: 500; transition: all 0.3s;">
                    <i class="bi bi-twitter" style="font-size: 1.3rem;"></i>
                    <span>Share on Twitter</span>
                </a>
                
                <a href="${emailUrl}" style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #EA4335; color: white; text-decoration: none; border-radius: 8px; font-weight: 500; transition: all 0.3s;">
                    <i class="bi bi-envelope" style="font-size: 1.3rem;"></i>
                    <span>Share via Email</span>
                </a>
                
                <button onclick="copyToClipboard('${shareText.replace(/'/g, "\\'")}'); this.closest('div').parentElement.parentElement.remove();" style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #6B7280; color: white; border: none; border-radius: 8px; font-weight: 500; cursor: pointer; transition: all 0.3s; font-size: 1rem;">
                    <i class="bi bi-clipboard" style="font-size: 1.3rem;"></i>
                    <span>Copy Text</span>
                </button>
            </div>
            
            <button onclick="this.closest('div').parentElement.remove();" style="width: 100%; margin-top: 1rem; padding: 0.8rem; background: #f0f0f0; color: #333; border: none; border-radius: 8px; cursor: pointer; font-weight: 500;">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Text copied to clipboard!', 'success');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Text copied to clipboard!', 'success');
    });
}

// ============================================
// ADD NECESSARY ANIMATIONS TO STYLESHEET
// ============================================

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);

// ============================================
// FARMMEDIC INITIALIZATION LOG
// ============================================

console.log('%cFarmMedic initialized', 'color: #2E7D32; font-size: 14px; font-weight: bold;');
console.log('%cModern UI with AI-powered plant disease detection', 'color: #66BB6A; font-size: 12px;');
