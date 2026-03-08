// RazorEdge AI Consulting - Form Handling

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Get form data
    const formData = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        company: form.company.value.trim(),
        message: form.message.value.trim()
    };
    
    // Validate
    if (!formData.name || !formData.email || !formData.message) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    if (!isValidEmail(formData.email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Create mailto link with form data
    const subject = encodeURIComponent('RazorEdge AI Consultation Request');
    const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Company: ${formData.company || 'Not provided'}\n\n` +
        `Message:\n${formData.message}\n\n` +
        `---\nSubmitted via RazorEdge AI website`
    );
    
    const mailtoLink = `mailto:info@razoredge.co.za?subject=${subject}&body=${body}`;
    
    // Try to open mailto
    try {
        // Option 1: Open mailto link
        window.location.href = mailtoLink;
        
        // Show success message
        setTimeout(() => {
            showMessage('✅ Opening your email client... Please send the pre-filled email to complete your request.', 'success');
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 500);
        
    } catch (error) {
        console.error('Form submission error:', error);
        
        // Fallback: Show contact info
        showMessage(
            `Please email us directly at info@razoredge.co.za with your details:
            
Name: ${formData.name}
Email: ${formData.email}
${formData.company ? `Company: ${formData.company}` : ''}

Message:
${formData.message}`,
            'error'
        );
        
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(message, type = 'success') {
    // Remove existing message if any
    const existing = document.querySelector('.form-message');
    if (existing) {
        existing.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message form-message-${type}`;
    messageEl.style.cssText = `
        padding: 16px 20px;
        margin-top: 16px;
        border-radius: 8px;
        font-weight: 600;
        text-align: center;
        animation: slideIn 0.3s ease;
        white-space: pre-line;
        line-height: 1.6;
    `;
    
    if (type === 'success') {
        messageEl.style.background = 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)';
        messageEl.style.color = '#065f46';
        messageEl.style.border = '2px solid #10b981';
    } else {
        messageEl.style.background = 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)';
        messageEl.style.color = '#991b1b';
        messageEl.style.border = '2px solid #ef4444';
    }
    
    messageEl.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Insert after submit button
    const submitBtn = document.querySelector('.contact-form button[type="submit"]');
    submitBtn.parentNode.insertBefore(messageEl, submitBtn.nextSibling);
    
    // Auto-remove after 8 seconds
    setTimeout(() => {
        messageEl.style.transition = 'opacity 0.5s';
        messageEl.style.opacity = '0';
        setTimeout(() => messageEl.remove(), 500);
    }, 8000);
}

// Track CTA clicks (optional analytics)
document.querySelectorAll('.btn, .nav-cta').forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        console.log('CTA clicked:', text);
        // Add analytics tracking here if needed
        // Example: gtag('event', 'cta_click', { button_text: text });
    });
});

// Scroll animations (fade in on scroll)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.service-card, .example-card, .why-point').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
