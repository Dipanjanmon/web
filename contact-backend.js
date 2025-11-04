// Alternative Contact Form Handler for Node.js Backend
// Use this instead of EmailJS if you prefer a backend solution

function initContactFormBackend() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const contactData = {
            from_name: formData.get('from_name'),
            from_email: formData.get('from_email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'var(--neon-magenta)';
                input.classList.add('error');
                
                setTimeout(() => {
                    input.style.borderColor = '';
                    input.classList.remove('error');
                }, 2000);
            } else {
                input.style.borderColor = 'var(--neon-green)';
                input.classList.add('success');
            }
        });
        
        if (!isValid) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactData.from_email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.querySelector('.btn__text').textContent;
        submitBtn.querySelector('.btn__text').textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        try {
            // Send to backend API
            const response = await fetch('http://localhost:3001/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(contactData)
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                console.log('Email sent successfully:', result);
                showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                
                // Reset input styles
                inputs.forEach(input => {
                    input.style.borderColor = '';
                    input.classList.remove('success', 'error');
                });
            } else {
                throw new Error(result.message || 'Failed to send message');
            }
            
        } catch (error) {
            console.error('Error sending email:', error);
            
            if (error.message.includes('Failed to fetch')) {
                showMessage('Unable to connect to server. Please check if the backend is running or contact me directly.', 'error');
            } else {
                showMessage(error.message || 'Failed to send message. Please try again or contact me directly.', 'error');
            }
        } finally {
            // Reset button state
            submitBtn.querySelector('.btn__text').textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    });
    
    // Helper function to show messages
    function showMessage(text, type) {
        // Remove existing messages
        const existingMessage = contactForm.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message form-message--${type}`;
        messageDiv.innerHTML = `
            <div class="form-message__content">
                <div class="form-message__icon">
                    ${type === 'success' ? 
                        '<svg viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' :
                        '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/><line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/></svg>'
                    }
                </div>
                <span class="form-message__text">${text}</span>
            </div>
        `;
        
        // Add message to form
        const formFooter = contactForm.querySelector('.form__footer');
        formFooter.appendChild(messageDiv);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// To use this backend solution:
// 1. Replace initContactForm() with initContactFormBackend() in the main app.js
// 2. Set up and run the Node.js backend server
// 3. Update the API endpoint URL if needed (currently set to localhost:3001)