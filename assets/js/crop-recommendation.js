// Crop Recommendation System JavaScript

function initializeCropRecommendation() {
    setupRecommendationForm();
    loadSavedFormData();
}

function setupRecommendationForm() {
    const form = document.getElementById('cropRecommendationForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        generateCropRecommendations();
    });
}

function loadSavedFormData() {
    const savedData = localStorage.getItem('cropRecommendationForm');
    if (!savedData) return;
    
    try {
        const formData = JSON.parse(savedData);
        
        Object.keys(formData).forEach(key => {
            const field = document.getElementById(key);
            if (field && formData[key]) {
                field.value = formData[key];
            }
        });
    } catch (e) {
        console.error('Error loading saved form data:', e);
    }
}

function generateCropRecommendations() {
    const resultsSection = document.getElementById('recommendationResults');
    const cropResults = document.getElementById('cropResults');
    
    if (!resultsSection || !cropResults) return;
    
    // Show loading state
    cropResults.innerHTML = showLoading();
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Get form data
    const formData = getFormData();
    
    // Save form data
    saveFormData(formData);
    
    // Simulate API delay
    setTimeout(() => {
        const recommendations = getCropRecommendations(formData);
        displayRecommendations(recommendations);
    }, 2000);
}

function getFormData() {
    return {
        location: document.getElementById('location').value,
        soilType: document.getElementById('soilType').value,
        season: document.getElementById('season').value,
        farmSize: document.getElementById('farmSize').value,
        waterSource: document.getElementById('waterSource').value
    };
}

function saveFormData(formData) {
    localStorage.setItem('cropRecommendationForm', JSON.stringify(formData));
}

function getCropRecommendations(formData) {
    // Crop database with growing conditions
    const cropDatabase = {
        rice: {
            name: 'Rice',
            scientific: 'Oryza sativa',
            icon: '🌾',
            suitableSoil: ['clay', 'loamy'],
            season: ['kharif'],
            waterNeed: 'high',
            region: ['bangalore', 'salem', 'nashik'],
            duration: '120-150 days',
            yield: '40-50 quintals/acre',
            advantages: ['High market demand', 'Good price stability', 'Suitable for clay soil']
        },
        wheat: {
            name: 'Wheat',
            scientific: 'Triticum aestivum',
            icon: '🌾',
            suitableSoil: ['loamy', 'black'],
            season: ['rabi'],
            waterNeed: 'medium',
            region: ['ludhiana', 'nashik'],
            duration: '120-140 days',
            yield: '25-35 quintals/acre',
            advantages: ['Good storage life', 'Multiple varieties available', 'Government support']
        },
        cotton: {
            name: 'Cotton',
            scientific: 'Gossypium',
            icon: '🌱',
            suitableSoil: ['black', 'red'],
            season: ['kharif'],
            waterNeed: 'medium',
            region: ['nashik', 'bangalore'],
            duration: '180-200 days',
            yield: '15-25 quintals/acre',
            advantages: ['High market value', 'Export potential', 'Industrial demand']
        },
        maize: {
            name: 'Maize',
            scientific: 'Zea mays',
            icon: '🌽',
            suitableSoil: ['sandy', 'loamy', 'red'],
            season: ['kharif', 'rabi'],
            waterNeed: 'medium',
            region: ['bangalore', 'salem', 'ludhiana'],
            duration: '90-120 days',
            yield: '30-45 quintals/acre',
            advantages: ['Short duration', 'Multiple seasons', 'Good animal feed']
        },
        tomato: {
            name: 'Tomato',
            scientific: 'Solanum lycopersicum',
            icon: '🍅',
            suitableSoil: ['sandy', 'loamy'],
            season: ['rabi', 'summer'],
            waterNeed: 'medium',
            region: ['bangalore', 'salem', 'nashik'],
            duration: '90-120 days',
            yield: '200-300 quintals/acre',
            advantages: ['High market value', 'Short duration', 'Multiple harvests']
        }
    };
    
    const recommendations = [];
    
    Object.keys(cropDatabase).forEach(cropKey => {
        const crop = cropDatabase[cropKey];
        let score = 0;
        let reasons = [];
        
        // Soil suitability (40% weight)
        if (crop.suitableSoil.includes(formData.soilType)) {
            score += 40;
            reasons.push('Suitable for your soil type');
        }
        
        // Season suitability (30% weight)
        if (crop.season.includes(formData.season)) {
            score += 30;
            reasons.push('Perfect for current season');
        }
        
        // Regional suitability (20% weight)
        if (crop.region.includes(formData.location)) {
            score += 20;
            reasons.push('Suitable for your region');
        }
        
        // Water source compatibility (10% weight)
        const waterCompatibility = getWaterCompatibility(crop.waterNeed, formData.waterSource);
        if (waterCompatibility) {
            score += 10;
            reasons.push('Compatible with your water source');
        }
        
        if (score >= 40) {
            recommendations.push({
                ...crop,
                score: score,
                reasons: reasons,
                recommendation: getRecommendationLevel(score)
            });
        }
    });
    
    // Sort by score
    recommendations.sort((a, b) => b.score - a.score);
    
    return recommendations;
}

function getWaterCompatibility(waterNeed, waterSource) {
    const compatibility = {
        'high': ['canal', 'river'],
        'medium': ['bore', 'canal', 'river'],
        'low': ['rain', 'bore', 'canal', 'river']
    };
    
    return compatibility[waterNeed] && compatibility[waterNeed].includes(waterSource);
}

function getRecommendationLevel(score) {
    if (score >= 80) return 'highly-recommended';
    if (score >= 60) return 'recommended';
    return 'suitable';
}

function displayRecommendations(recommendations) {
    const cropResults = document.getElementById('cropResults');
    
    if (recommendations.length === 0) {
        cropResults.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🌱</div>
                <h4>No Perfect Matches Found</h4>
                <p>Based on your inputs, we couldn't find ideal crop matches. Consider adjusting your criteria or consult with local agricultural experts.</p>
            </div>
        `;
        return;
    }
    
    const recommendationsHTML = recommendations.map(crop => `
        <div class="crop-recommendation-card ${crop.recommendation}">
            <div class="crop-header">
                <div class="crop-icon">${crop.icon}</div>
                <div class="crop-name">
                    <h4>${crop.name}</h4>
                    <p class="crop-scientific">${crop.scientific}</p>
                </div>
                <div class="recommendation-badge badge-${crop.recommendation}">
                    ${getRecommendationText(crop.recommendation)}
                </div>
            </div>
            
            <div class="crop-details">
                <div class="detail-row">
                    <span class="detail-label">Duration:</span>
                    <span class="detail-value">${crop.duration}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Expected Yield:</span>
                    <span class="detail-value">${crop.yield}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Water Requirement:</span>
                    <span class="detail-value">${crop.waterNeed}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Match Score:</span>
                    <span class="detail-value">${crop.score}%</span>
                </div>
            </div>
            
            <div class="crop-advantages">
                <div class="advantages-title">Why This Crop:</div>
                <ul class="advantages-list">
                    ${crop.reasons.map(reason => `<li>${reason}</li>`).join('')}
                    ${crop.advantages.slice(0, 2).map(advantage => `<li>${advantage}</li>`).join('')}
                </ul>
            </div>
            
            <div class="crop-actions">
                <button class="btn btn-small btn-primary" onclick="viewCropDetails('${crop.name}')">
                    View Details
                </button>
                <button class="btn btn-small btn-secondary" onclick="addToFarmPlan('${crop.name}')">
                    Add to Plan
                </button>
            </div>
        </div>
    `).join('');
    
    cropResults.innerHTML = recommendationsHTML;
    
    // Add animation to cards
    setTimeout(() => {
        const cards = document.querySelectorAll('.crop-recommendation-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

function getRecommendationText(level) {
    const texts = {
        'highly-recommended': 'Highly Recommended',
        'recommended': 'Recommended',
        'suitable': 'Suitable'
    };
    return texts[level] || 'Suitable';
}

// Action handlers
window.viewCropDetails = function(cropName) {
    alert(`Detailed information about ${cropName} will be displayed here.`);
};

window.addToFarmPlan = function(cropName) {
    const farmPlan = loadFromStorage('farmPlan') || [];
    
    if (!farmPlan.some(crop => crop.name === cropName)) {
        farmPlan.push({
            name: cropName,
            addedDate: new Date().toISOString(),
            status: 'planned'
        });
        
        saveToStorage('farmPlan', farmPlan);
        alert(`${cropName} added to your farming plan successfully!`);
    } else {
        alert(`${cropName} is already in your farming plan.`);
    }
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'crop-recommendation.html') {
        initializeCropRecommendation();
    }
});