// Expert Contact JavaScript

function initializeExpertContact() {
    setupQuickHelpCards();
    setupExpertContactForm();
}

function setupQuickHelpCards() {
    const helpCards = document.querySelectorAll('.help-card');
    helpCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

window.showContactForm = function(type) {
    const contactFormSection = document.getElementById('contactFormSection');
    const problemTypeSelect = document.getElementById('problemType');
    
    if (!contactFormSection || !problemTypeSelect) return;
    
    // Show form
    contactFormSection.style.display = 'block';
    contactFormSection.scrollIntoView({ behavior: 'smooth' });
    
    // Pre-select problem type based on card clicked
    const problemTypeMap = {
        'general': 'other',
        'pest': 'pest-control',
        'disease': 'disease-management',
        'soil': 'soil-health'
    };
    
    if (problemTypeMap[type]) {
        problemTypeSelect.value = problemTypeMap[type];
    }
};

function setupExpertContactForm() {
    const form = document.getElementById('expertContactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitExpertQuery();
    });
}

function submitExpertQuery() {
    const formData = {
        name: document.getElementById('farmerName').value,
        phone: document.getElementById('farmerPhone').value,
        location: document.getElementById('farmerLocation').value,
        problemType: document.getElementById('problemType').value,
        description: document.getElementById('problemDescription').value,
        urgency: document.getElementById('urgency').value,
        timestamp: new Date().toISOString()
    };
    
    // Save query to local storage (in real app, would send to server)
    const queries = loadFromStorage('expertQueries') || [];
    queries.push(formData);
    saveToStorage('expertQueries', queries);
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    document.getElementById('expertContactForm').reset();
    document.getElementById('contactFormSection').style.display = 'none';
}

function showSuccessMessage() {
    const successHTML = `
        <div class="success-message">
            <div class="success-icon">✅</div>
            <h4>Query Submitted Successfully!</h4>
            <p>Your query has been forwarded to our agricultural experts. You can expect a response within 24-48 hours based on the urgency level.</p>
        </div>
    `;
    
    // Insert success message at the top of main content
    const mainContainer = document.querySelector('.main .container');
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = successHTML;
    
    mainContainer.insertBefore(tempDiv.firstChild, mainContainer.firstChild);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        const successMsg = document.querySelector('.success-message');
        if (successMsg) {
            successMsg.remove();
        }
    }, 5000);
}

window.contactExpert = function(expertId) {
    const experts = {
        'rajesh': {
            name: 'Dr. Rajesh Kumar',
            phone: '+91-9876543210',
            email: 'rajesh.kumar@kau.edu',
            specialty: 'Crop Protection'
        },
        'priya': {
            name: 'Dr. Priya Sharma',
            phone: '+91-9876543211',
            email: 'priya.sharma@iari.edu',
            specialty: 'Soil Health'
        },
        'suresh': {
            name: 'Dr. Suresh Patel',
            phone: '+91-9876543212',
            email: 'suresh.patel@gau.edu',
            specialty: 'Irrigation'
        }
    };
    
    const expert = experts[expertId];
    if (!expert) return;
    
    const message = `Hello ${expert.name},\n\nI would like to consult with you regarding ${expert.specialty.toLowerCase()} for my farm. Please let me know your availability.\n\nThank you.`;
    
    // Create contact options modal
    const modalHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
            <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 400px; width: 90%;">
                <h3 style="margin-bottom: 1rem; color: var(--primary-green);">Contact ${expert.name}</h3>
                <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">Choose your preferred contact method:</p>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <a href="tel:${expert.phone}" style="display: block; padding: 1rem; background: var(--primary-green); color: white; text-decoration: none; border-radius: 8px; text-align: center;">📞 Call ${expert.phone}</a>
                    <a href="mailto:${expert.email}?subject=Agricultural Consultation&body=${encodeURIComponent(message)}" style="display: block; padding: 1rem; background: var(--accent-blue); color: white; text-decoration: none; border-radius: 8px; text-align: center;">✉️ Send Email</a>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" style="padding: 0.5rem; background: var(--medium-gray); border: none; border-radius: 8px; cursor: pointer;">Close</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = modalHTML;
    document.body.appendChild(modalDiv.firstChild);
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'expert-contact.html') {
        initializeExpertContact();
    }
});