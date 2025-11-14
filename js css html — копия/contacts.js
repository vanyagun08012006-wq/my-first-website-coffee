// Form validation and submission for contacts page
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = form.querySelector('.submit-btn');

    // Real-time validation
    form.addEventListener('input', function(e) {
        validateField(e.target);
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });

    // Field validation
    function validateField(field) {
        const errorElement = field.parentElement.querySelector('.error-message');
        let isValid = true;
        let message = '';

        switch(field.type) {
            case 'text':
                if (field.id === 'firstName' || field.id === 'lastName') {
                    isValid = field.value.trim().length >= 2;
                    message = isValid ? '' : 'Минимум 2 символа';
                }
                break;

            case 'email':
                isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
                message = isValid ? '' : 'Введите корректный email';
                break;

            case 'tel':
                const phoneDigits = field.value.replace(/\D/g, '');
                isValid = phoneDigits.length >= 11;
                message = isValid ? '' : 'Введите корректный номер';
                break;

            case 'password':
                if (field.id === 'password') {
                    isValid = field.value.length >= 6;
                    message = isValid ? '' : 'Минимум 6 символов';
                    updatePasswordStrength(field.value);
                } else if (field.id === 'confirmPassword') {
                    const password = document.getElementById('password').value;
                    isValid = field.value === password;
                    message = isValid ? '' : 'Пароли не совпадают';
                }
                break;

            case 'checkbox':
                if (field.id === 'terms') {
                    isValid = field.checked;
                    message = isValid ? '' : 'Необходимо принять условия';
                }
                break;
        }

        // Update field state
        if (isValid) {
            field.classList.remove('error');
        } else {
            field.classList.add('error');
        }
        
        errorElement.textContent = message;
        return isValid;
    }

    // Form validation
    function validateForm() {
        const fields = form.querySelectorAll('input[required]');
        let isValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        // Check if at least one coffee preference is selected
        const preferences = form.querySelectorAll('input[name="preferences"]:checked');
        if (preferences.length === 0) {
            isValid = false;
            const preferencesGroup = form.querySelector('.coffee-preferences');
            if (!preferencesGroup.querySelector('.error-message')) {
                const errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                errorElement.textContent = 'Выберите хотя бы одно предпочтение';
                preferencesGroup.appendChild(errorElement);
            }
        }

        return isValid;
    }

    // Form submission
    function submitForm() {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Show success state briefly
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            setTimeout(() => {
                // Hide form and show success message
                form.style.display = 'none';
                successMessage.classList.add('active');
                
                // Reset button state
                submitBtn.classList.remove('success');
                submitBtn.disabled = false;
            }, 1000);
        }, 2000);
    }

    // Phone input formatting
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.startsWith('7') || value.startsWith('8')) {
            value = value.substring(1);
        }
        
        if (value.length > 0) {
            let formattedValue = '+7 ';
            
            if (value.length > 0) {
                formattedValue += '(' + value.substring(0, 3);
            }
            if (value.length > 3) {
                formattedValue += ') ' + value.substring(3, 6);
            }
            if (value.length > 6) {
                formattedValue += '-' + value.substring(6, 8);
            }
            if (value.length > 8) {
                formattedValue += '-' + value.substring(8, 10);
            }
            
            e.target.value = formattedValue;
        }
    });

    // Password strength indicator
    const passwordInput = document.getElementById('password');
    passwordInput.addEventListener('input', function(e) {
        updatePasswordStrength(e.target.value);
    });

    // Add animation to form elements
    const formElements = form.querySelectorAll('.form-group');
    formElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
        element.style.animation = 'fadeInUp 0.6s ease both';
    });
});

// Password strength calculation
function updatePasswordStrength(password) {
    const strength = calculatePasswordStrength(password);
    const passwordGroup = document.getElementById('password').parentElement;
    const existingIndicator = passwordGroup.querySelector('.password-strength');
    
    if (existingIndicator) {
        existingIndicator.remove();
    }
    
    if (password.length > 0) {
        const indicator = document.createElement('div');
        indicator.className = 'password-strength';
        indicator.innerHTML = `
            <div class="strength-bar">
                <div class="strength-fill" data-strength="${strength}"></div>
            </div>
            <div class="strength-text">${getStrengthText(strength)}</div>
        `;
        
        passwordGroup.appendChild(indicator);
        
        // Animate strength bar
        setTimeout(() => {
            const strengthFill = indicator.querySelector('.strength-fill');
            strengthFill.style.width = `${strength * 25}%`;
            strengthFill.style.background = getStrengthColor(strength);
        }, 100);
    }
}

function calculatePasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    return Math.min(strength, 4);
}

function getStrengthText(strength) {
    const texts = ['Слабый', 'Средний', 'Хороший', 'Отличный'];
    return texts[strength - 1] || 'Очень слабый';
}

function getStrengthColor(strength) {
    const colors = ['#e74c3c', '#f39c12', '#3498db', '#2ecc71'];
    return colors[strength - 1] || '#e74c3c';
}

// Reset form function
function resetForm() {
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    
    form.reset();
    form.style.display = 'block';
    successMessage.classList.remove('active');
    
    // Clear error messages
    form.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    // Clear error classes
    form.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
    });
    
    // Remove password strength indicator
    const strengthIndicator = form.querySelector('.password-strength');
    if (strengthIndicator) {
        strengthIndicator.remove();
    }
    
    // Re-add animations
    const formElements = form.querySelectorAll('.form-group');
    formElements.forEach((element, index) => {
        element.style.animation = 'fadeInUp 0.6s ease both';
        element.style.animationDelay = `${index * 0.1}s`;
    });
}

// Add CSS for password strength
const strengthStyle = document.createElement('style');
strengthStyle.textContent = `
    .password-strength {
        margin-top: 10px;
    }
    .strength-bar {
        height: 6px;
        background: #e9ecef;
        border-radius: 3px;
        overflow: hidden;
        margin-bottom: 6px;
    }
    .strength-fill {
        height: 100%;
        width: 0%;
        transition: all 0.3s ease;
        border-radius: 3px;
    }
    .strength-text {
        font-size: 0.8rem;
        color: #6c757d;
        text-align: center;
    }
`;
document.head.appendChild(strengthStyle);