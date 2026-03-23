// ============================================================
// NIA PORTAL — REGISTRATION JAVASCRIPT
// ============================================================

let currentStep = 1;
let totalSteps = 5;
let selectedRole = null;
let userRole = null;

// Tag collections
let tags = {
    languages: [],
    areas: [],
    specializations: [],
    certifications: [],
    approaches: []
};

// ============================================================
// ROLE SELECTION FUNCTIONS
// ============================================================

function selectRole(role) {
    selectedRole = role;
    
    // Remove selected class from all cards
    document.querySelectorAll('.role-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    const selectedCard = document.getElementById(`${role}Card`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Enable continue button
    const continueBtn = document.getElementById('continueBtn');
    if (continueBtn) {
        continueBtn.disabled = false;
        continueBtn.textContent = `Continue as ${role === 'mentor' ? 'Mentor' : 'Counselor'} →`;
    }
}

function proceedToRegistration() {
    if (!selectedRole) {
        alert('Please select a role to continue');
        return;
    }
    
    userRole = selectedRole;
    
    // Hide role selection
    document.getElementById('role-selection').style.display = 'none';
    
    // Show registration form
    document.getElementById('registration-wrapper').style.display = 'block';
    
    // Set user role in hidden input
    document.getElementById('userRole').value = userRole;
    
    // Update UI based on role
    updateRegistrationForRole(userRole);
    
    // Initialize tag inputs
    initTagInputs();
    
    // Initialize file uploads
    initFileUploads();
    
    // Initialize photo upload
    initPhotoUpload();
    
    // Update progress
    updateProgress();
}

function updateRegistrationForRole(role) {
    const isMentor = role === 'mentor';
    const roleTitle = document.getElementById('regRoleTitle');
    const roleDesc = document.getElementById('regRoleDesc');
    const counselorFields = document.getElementById('counselorFields');
    const occupationStep = document.querySelector('.step-item[data-step="2"]');
    
    if (roleTitle) {
        roleTitle.textContent = isMentor ? 'Mentor Registration' : 'Counselor Registration';
    }
    
    if (roleDesc) {
        roleDesc.textContent = isMentor 
            ? 'Share your expertise and guide the next generation'
            : 'Support students with professional counseling services';
    }
    
    // Show/hide counselor-specific fields
    if (counselorFields) {
        counselorFields.style.display = isMentor ? 'none' : 'block';
    }
    
    // For counselors, hide the occupation step entirely
    if (!isMentor && occupationStep) {
        occupationStep.style.display = 'none';
        // Adjust step numbers for remaining steps
        adjustStepNumbersForCounselor();
    } else if (occupationStep) {
        occupationStep.style.display = 'flex';
        totalSteps = 5;
    }
}

function adjustStepNumbersForCounselor() {
    totalSteps = 4;
    const steps = document.querySelectorAll('.step-item');
    let visibleIndex = 1;
    
    steps.forEach((step, index) => {
        if (step.style.display !== 'none') {
            step.setAttribute('data-step', visibleIndex);
            const stepNum = step.querySelector('.step-number');
            if (stepNum) stepNum.textContent = visibleIndex;
            visibleIndex++;
        }
    });
}

// ============================================================
// STEP NAVIGATION
// ============================================================

function goToStep(step) {
    if (step < currentStep || (step === currentStep + 1 && validateCurrentStep())) {
        currentStep = step;
        renderStep();
    }
}

function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            currentStep++;
            renderStep();
        }
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        renderStep();
    }
}

function renderStep() {
    // Hide all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    const currentStepEl = document.getElementById(`step${currentStep}`);
    if (currentStepEl) {
        currentStepEl.classList.add('active');
    }
    
    // Update step items
    document.querySelectorAll('.step-item').forEach((item, index) => {
        const stepNum = parseInt(item.getAttribute('data-step'));
        item.classList.remove('active', 'completed');
        
        if (stepNum === currentStep) {
            item.classList.add('active');
        } else if (stepNum < currentStep) {
            item.classList.add('completed');
        }
    });
    
    // Update buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const stepBadge = document.getElementById('stepBadge');
    
    if (prevBtn) prevBtn.disabled = currentStep === 1;
    
    if (stepBadge) {
        stepBadge.textContent = `Step ${currentStep} of ${totalSteps}`;
    }
    
    if (currentStep === totalSteps) {
        if (nextBtn) nextBtn.style.display = 'none';
        if (submitBtn) submitBtn.style.display = 'flex';
    } else {
        if (nextBtn) nextBtn.style.display = 'flex';
        if (submitBtn) submitBtn.style.display = 'none';
    }
    
    updateProgress();
}

function validateCurrentStep() {
    const currentStepEl = document.getElementById(`step${currentStep}`);
    const requiredFields = currentStepEl.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--red)';
            isValid = false;
        } else {
            field.style.borderColor = 'var(--gray-200)';
        }
    });
    
    // Special validation for step 5
    if (currentStep === totalSteps) {
        const termsCheckbox = document.getElementById('terms');
        if (termsCheckbox && !termsCheckbox.checked) {
            alert('Please agree to the Terms of Service to continue');
            isValid = false;
        }
    }
    
    if (!isValid) {
        alert('Please fill in all required fields');
    }
    
    return isValid;
}

function updateProgress() {
    const completedSteps = currentStep - 1;
    const percentage = (completedSteps / totalSteps) * 100;
    
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
    
    if (progressPercent) {
        progressPercent.textContent = `${Math.round(percentage)}%`;
    }
}

// ============================================================
// TAG INPUT FUNCTIONS
// ============================================================

function initTagInputs() {
    initTagInput('languagesContainer', 'languages', 'languageInput');
    initTagInput('areasContainer', 'areas', 'areaInput');
    initTagInput('specializationsContainer', 'specializations', 'specializationInput');
    initTagInput('certsContainer', 'certifications', 'certInput');
    initTagInput('approachesContainer', 'approaches', 'approachInput');
}

function initTagInput(containerId, tagKey, inputId) {
    const container = document.getElementById(containerId);
    const input = document.getElementById(inputId);
    if (!container || !input) return;
    
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && input.value.trim()) {
            e.preventDefault();
            const value = input.value.trim();
            if (!tags[tagKey].includes(value)) {
                tags[tagKey].push(value);
                renderTags(containerId, tagKey);
                input.value = '';
                updateHiddenField(tagKey);
            }
        }
    });
}

function renderTags(containerId, tagKey) {
    const container = document.getElementById(containerId);
    const existingTags = container.querySelectorAll('.tag-pill');
    existingTags.forEach(tag => tag.remove());
    
    const input = container.querySelector('.tag-input');
    
    tags[tagKey].forEach((value, index) => {
        const tag = document.createElement('span');
        tag.className = 'tag-pill';
        tag.innerHTML = `${value}<button type="button" onclick="removeTag('${tagKey}', ${index}, '${containerId}')">×</button>`;
        container.insertBefore(tag, input);
    });
}

window.removeTag = function(tagKey, index, containerId) {
    tags[tagKey].splice(index, 1);
    renderTags(containerId, tagKey);
    updateHiddenField(tagKey);
};

function updateHiddenField(tagKey) {
    const hiddenField = document.getElementById(tagKey);
    if (hiddenField) {
        hiddenField.value = tags[tagKey].join(', ');
    }
}

// ============================================================
// FILE UPLOAD FUNCTIONS
// ============================================================

function initFileUploads() {
    initFileUpload('licenseUpload', 'licenseFile', 'licenseFileName');
    initFileUpload('certUpload', 'certFile', 'certFileName');
}

function initFileUpload(uploadId, inputId, nameId) {
    const uploadZone = document.getElementById(uploadId);
    const fileInput = document.getElementById(inputId);
    const fileNameSpan = document.getElementById(nameId);
    
    if (!uploadZone || !fileInput) return;
    
    uploadZone.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', () => {
        if (fileInput.files[0]) {
            uploadZone.style.borderColor = 'var(--green)';
            if (fileNameSpan) {
                fileNameSpan.textContent = `✓ ${fileInput.files[0].name}`;
            }
        }
    });
}

function initPhotoUpload() {
    const photoInput = document.getElementById('profilePhoto');
    const preview = document.getElementById('photoPreview');
    
    if (!photoInput || !preview) return;
    
    photoInput.addEventListener('change', () => {
        const file = photoInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        }
    });
}

// ============================================================
// FORM SUBMISSION
// ============================================================

function submitRegistration() {
    if (!validateCurrentStep()) return;
    
    // Collect all form data
    const formData = {
        role: userRole,
        firstName: document.getElementById('firstName')?.value,
        lastName: document.getElementById('lastName')?.value,
        email: document.getElementById('email')?.value,
        phone: document.getElementById('phone')?.value,
        location: document.getElementById('location')?.value,
        bio: document.getElementById('bio')?.value,
        languages: tags.languages,
        jobTitle: document.getElementById('jobTitle')?.value,
        employer: document.getElementById('employer')?.value,
        industry: document.getElementById('industry')?.value,
        experience: document.getElementById('experience')?.value,
        mentorshipAreas: tags.areas,
        specializations: tags.specializations,
        educationLevel: document.getElementById('educationLevel')?.value,
        fieldOfStudy: document.getElementById('fieldOfStudy')?.value,
        institution: document.getElementById('institution')?.value,
        gradYear: document.getElementById('gradYear')?.value,
        licenseNumber: document.getElementById('licenseNumber')?.value,
        issuingBody: document.getElementById('issuingBody')?.value,
        licenseExpiry: document.getElementById('licenseExpiry')?.value,
        certifications: tags.certifications,
        linkedin: document.getElementById('linkedin')?.value,
        website: document.getElementById('website')?.value,
        videoUrl: document.getElementById('videoUrl')?.value,
        sessionDuration: document.getElementById('sessionDuration')?.value,
        maxStudents: document.getElementById('maxStudents')?.value
    };
    
    // Add counselor-specific fields
    if (userRole === 'counselor') {
        formData.counselingType = document.getElementById('counselingType')?.value;
        formData.approaches = tags.approaches;
    }
    
    console.log('Registration Data:', formData);
    
    // Save to localStorage for demo
    localStorage.setItem('userData', JSON.stringify(formData));
    localStorage.setItem('userRole', userRole);
    localStorage.setItem('isLoggedIn', 'true');
    
    // Show success and redirect
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating your account...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert(`Welcome to Nia Portal, ${formData.firstName}!\n\nYour ${userRole === 'mentor' ? 'mentor' : 'counselor'} profile has been created successfully.\n\nYou will now be redirected to your dashboard.`);
        window.location.href = `dashboard.html?role=${userRole}`;
    }, 1500);
}

function cancelRegistration() {
    if (confirm('Are you sure you want to cancel? Your progress will be lost.')) {
        window.location.href = 'index.html';
    }
}

// ============================================================
// INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Check if coming from login with existing session
    const urlParams = new URLSearchParams(window.location.search);
    const roleParam = urlParams.get('role');
    
    if (roleParam === 'mentor' || roleParam === 'counselor') {
        // Auto-select role and proceed
        selectRole(roleParam);
        setTimeout(() => proceedToRegistration(), 100);
    }
});