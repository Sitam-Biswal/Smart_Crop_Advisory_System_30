// Pest & Disease Management JavaScript

function initializePestDisease() {
    setupProblemIdentification();
    loadCommonProblems();
    setupModal();
}

function setupProblemIdentification() {
    const cropSelect = document.getElementById('cropType');
    const symptomSelect = document.getElementById('symptomType');
    
    if (cropSelect && symptomSelect) {
        cropSelect.addEventListener('change', updateSymptomOptions);
        symptomSelect.addEventListener('change', updateIdentificationButton);
    }
}

function updateSymptomOptions() {
    const cropType = document.getElementById('cropType').value;
    const symptomSelect = document.getElementById('symptomType');
    
    const cropSymptoms = {
        rice: [
            { value: 'leaf', text: 'Leaf Problems (spots, yellowing, wilting)' },
            { value: 'stem', text: 'Stem Issues (boring, breaking)' },
            { value: 'panicle', text: 'Panicle Problems (empty grains)' },
            { value: 'insects', text: 'Insect Damage' }
        ],
        wheat: [
            { value: 'leaf', text: 'Leaf Problems (rust, blight)' },
            { value: 'stem', text: 'Stem Issues (rust, lodging)' },
            { value: 'grain', text: 'Grain Problems (black point)' },
            { value: 'insects', text: 'Insect Damage' }
        ],
        cotton: [
            { value: 'leaf', text: 'Leaf Problems (curl, spots)' },
            { value: 'boll', text: 'Boll Issues (rot, worms)' },
            { value: 'stem', text: 'Stem Problems' },
            { value: 'insects', text: 'Insect Damage' }
        ],
        tomato: [
            { value: 'leaf', text: 'Leaf Problems (blight, curl)' },
            { value: 'fruit', text: 'Fruit Issues (rot, cracking)' },
            { value: 'stem', text: 'Stem Problems (wilt)' },
            { value: 'insects', text: 'Insect Damage' }
        ],
        onion: [
            { value: 'leaf', text: 'Leaf Problems (tip burn, blight)' },
            { value: 'bulb', text: 'Bulb Issues (rot, sprouting)' },
            { value: 'root', text: 'Root Problems' },
            { value: 'insects', text: 'Insect Damage' }
        ],
        potato: [
            { value: 'leaf', text: 'Leaf Problems (blight, curl)' },
            { value: 'tuber', text: 'Tuber Issues (rot, scab)' },
            { value: 'stem', text: 'Stem Problems' },
            { value: 'insects', text: 'Insect Damage' }
        ]
    };
    
    if (cropType && cropSymptoms[cropType]) {
        symptomSelect.innerHTML = '<option value="">Select symptom</option>';
        cropSymptoms[cropType].forEach(symptom => {
            const option = document.createElement('option');
            option.value = symptom.value;
            option.textContent = symptom.text;
            symptomSelect.appendChild(option);
        });
    }
}

function updateIdentificationButton() {
    const cropType = document.getElementById('cropType').value;
    const symptomType = document.getElementById('symptomType').value;
    const identifyBtn = document.querySelector('button[onclick="identifyProblem()"]');
    
    if (identifyBtn) {
        identifyBtn.disabled = !(cropType && symptomType);
    }
}

window.identifyProblem = function() {
    const cropType = document.getElementById('cropType').value;
    const symptomType = document.getElementById('symptomType').value;
    
    if (!cropType || !symptomType) {
        alert('Please select both crop type and symptom type');
        return;
    }
    
    const resultsSection = document.getElementById('problemResults');
    const diagnosisContent = document.getElementById('diagnosisContent');
    
    if (!resultsSection || !diagnosisContent) return;
    
    // Show loading
    diagnosisContent.innerHTML = showLoading();
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Simulate diagnosis delay
    setTimeout(() => {
        const diagnosis = getDiagnosis(cropType, symptomType);
        displayDiagnosis(diagnosis);
    }, 2000);
};

function getDiagnosis(cropType, symptomType) {
    const diagnosisDatabase = {
        rice: {
            leaf: [
                {
                    name: 'Blast Disease',
                    scientific: 'Pyricularia oryzae',
                    severity: 'high',
                    icon: '🍃',
                    symptoms: ['Diamond-shaped lesions on leaves', 'Gray center with brown margins', 'Lesions may join together'],
                    causes: ['High humidity', 'Dense planting', 'Excessive nitrogen fertilizer'],
                    treatment: ['Apply Tricyclazole fungicide', 'Reduce plant density', 'Balance fertilizer application'],
                    prevention: ['Use resistant varieties', 'Proper field drainage', 'Avoid excessive nitrogen']
                },
                {
                    name: 'Bacterial Leaf Blight',
                    scientific: 'Xanthomonas oryzae',
                    severity: 'medium',
                    icon: '🦠',
                    symptoms: ['Water-soaked lesions', 'Yellow to brown stripes', 'Wilting of leaves'],
                    causes: ['Wounds from insects or wind', 'High humidity', 'Contaminated tools'],
                    treatment: ['Apply copper-based bactericide', 'Remove infected plants', 'Improve field hygiene'],
                    prevention: ['Use certified seeds', 'Avoid overhead irrigation', 'Clean tools regularly']
                }
            ],
            stem: [
                {
                    name: 'Stem Borer',
                    scientific: 'Scirpophaga incertulas',
                    severity: 'high',
                    icon: '🐛',
                    symptoms: ['Dead hearts in young plants', 'White ears in mature plants', 'Holes in stem'],
                    causes: ['Moth laying eggs on leaves', 'Favorable temperature and humidity'],
                    treatment: ['Apply Chlorantraniliprole', 'Release Trichogramma parasites', 'Remove dead hearts'],
                    prevention: ['Synchronous planting', 'Avoid excessive nitrogen', 'Use pheromone traps']
                }
            ],
            insects: [
                {
                    name: 'Brown Plant Hopper',
                    scientific: 'Nilaparvata lugens',
                    severity: 'high',
                    icon: '🦟',
                    symptoms: ['Yellowing and drying of plants', 'Hopperburn symptoms', 'Sticky honeydew on leaves'],
                    causes: ['Excessive nitrogen fertilizer', 'Dense planting', 'High humidity'],
                    treatment: ['Apply Imidacloprid', 'Use light traps', 'Maintain water level'],
                    prevention: ['Use resistant varieties', 'Balanced fertilization', 'Natural enemies conservation']
                }
            ]
        },
        wheat: {
            leaf: [
                {
                    name: 'Leaf Rust',
                    scientific: 'Puccinia triticina',
                    severity: 'high',
                    icon: '🦠',
                    symptoms: ['Orange-red pustules on leaves', 'Scattered distribution', 'Leaves may dry up'],
                    causes: ['Cool, moist weather', 'Susceptible varieties', 'Wind dispersal'],
                    treatment: ['Apply Propiconazole', 'Use resistant varieties', 'Remove infected debris'],
                    prevention: ['Grow resistant varieties', 'Proper crop rotation', 'Timely sowing']
                }
            ],
            stem: [
                {
                    name: 'Stem Rust',
                    scientific: 'Puccinia graminis',
                    severity: 'high',
                    icon: '🍂',
                    symptoms: ['Dark red pustules on stem', 'Black spores later', 'Stem weakening'],
                    causes: ['Warm, humid weather', 'Susceptible varieties'],
                    treatment: ['Apply Tebuconazole', 'Use resistant varieties', 'Early harvesting'],
                    prevention: ['Resistant varieties', 'Proper field sanitation', 'Avoid late sowing']
                }
            ]
        },
        cotton: {
            leaf: [
                {
                    name: 'Cotton Leaf Curl Virus',
                    scientific: 'Begomovirus',
                    severity: 'high',
                    icon: '🦠',
                    symptoms: ['Upward curling of leaves', 'Vein thickening', 'Stunted growth'],
                    causes: ['Whitefly transmission', 'Infected plants nearby'],
                    treatment: ['Control whiteflies', 'Remove infected plants', 'Use virus-free seeds'],
                    prevention: ['Whitefly management', 'Use resistant varieties', 'Proper field hygiene']
                }
            ],
            boll: [
                {
                    name: 'Bollworm',
                    scientific: 'Helicoverpa armigera',
                    severity: 'high',
                    icon: '🐛',
                    symptoms: ['Holes in bolls', 'Damaged squares', 'Larva inside bolls'],
                    causes: ['Moth laying eggs', 'Favorable weather'],
                    treatment: ['Apply Spinosad', 'Use pheromone traps', 'Hand picking of larvae'],
                    prevention: ['Monitor with traps', 'Bt cotton varieties', 'Proper timing of sprays']
                }
            ]
        },
        tomato: {
            leaf: [
                {
                    name: 'Early Blight',
                    scientific: 'Alternaria solani',
                    severity: 'medium',
                    icon: '🍃',
                    symptoms: ['Circular brown spots', 'Target-like appearance', 'Yellowing of leaves'],
                    causes: ['High humidity', 'Warm temperatures', 'Poor air circulation'],
                    treatment: ['Apply Mancozeb', 'Improve ventilation', 'Remove infected leaves'],
                    prevention: ['Proper spacing', 'Avoid overhead watering', 'Crop rotation']
                }
            ],
            fruit: [
                {
                    name: 'Blossom End Rot',
                    scientific: 'Calcium deficiency',
                    severity: 'medium',
                    icon: '🍅',
                    symptoms: ['Dark spots on fruit bottom', 'Sunken areas', 'Leathery appearance'],
                    causes: ['Calcium deficiency', 'Inconsistent watering', 'Root damage'],
                    treatment: ['Apply calcium chloride', 'Consistent watering', 'Mulching'],
                    prevention: ['Maintain soil moisture', 'Proper calcium levels', 'Avoid root damage']
                }
            ]
        }
    };
    
    const cropProblems = diagnosisDatabase[cropType];
    if (!cropProblems || !cropProblems[symptomType]) {
        return [{
            name: 'Problem Not Found',
            severity: 'medium',
            icon: '❓',
            symptoms: ['Unable to identify specific problem'],
            causes: ['Multiple factors possible'],
            treatment: ['Consult local agricultural expert'],
            prevention: ['Regular monitoring', 'Good agricultural practices']
        }];
    }
    
    return cropProblems[symptomType];
}

function displayDiagnosis(diagnoses) {
    const diagnosisContent = document.getElementById('diagnosisContent');
    
    const diagnosisHTML = diagnoses.map(diagnosis => `
        <div class="diagnosis-card">
            <div class="diagnosis-header">
                <div class="diagnosis-icon">${diagnosis.icon}</div>
                <div class="diagnosis-info">
                    <h4>${diagnosis.name}</h4>
                    ${diagnosis.scientific ? `<p><em>${diagnosis.scientific}</em></p>` : ''}
                </div>
                <div class="diagnosis-severity severity-${diagnosis.severity}">
                    ${diagnosis.severity.toUpperCase()}
                </div>
            </div>
            
            <div class="diagnosis-details">
                <div class="detail-section">
                    <h5>Symptoms</h5>
                    <ul>
                        ${diagnosis.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="detail-section">
                    <h5>Causes</h5>
                    <ul>
                        ${diagnosis.causes.map(cause => `<li>${cause}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="treatment-steps">
                <h4>Treatment Steps</h4>
                <ol>
                    ${diagnosis.treatment.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
            
            <div class="precautions">
                <h4>⚠️ Prevention Tips</h4>
                <p>${diagnosis.prevention.join(', ')}</p>
            </div>
        </div>
    `).join('');
    
    diagnosisContent.innerHTML = diagnosisHTML;
}

function loadCommonProblems() {
    setupProblemCards();
}

function setupProblemCards() {
    const problemCards = document.querySelectorAll('.problem-card');
    problemCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

window.showProblemDetails = function(problemType) {
    const problemData = {
        aphids: {
            name: 'Aphids',
            scientific: 'Aphididae',
            icon: '🐛',
            description: 'Small, soft-bodied insects that feed on plant sap',
            symptoms: ['Curled leaves', 'Sticky honeydew', 'Yellowing of plants', 'Stunted growth'],
            treatment: [
                'Spray with neem oil or insecticidal soap',
                'Use yellow sticky traps',
                'Introduce ladybugs or other natural predators',
                'Apply systemic insecticides if severe'
            ],
            prevention: [
                'Regular monitoring of crops',
                'Avoid excessive nitrogen fertilization',
                'Maintain proper plant spacing',
                'Encourage beneficial insects'
            ]
        },
        blast: {
            name: 'Leaf Blast',
            scientific: 'Pyricularia oryzae',
            icon: '🍃',
            description: 'Fungal disease causing diamond-shaped lesions on leaves',
            symptoms: ['Diamond-shaped spots', 'Gray centers with brown borders', 'Leaf burning'],
            treatment: [
                'Apply Tricyclazole fungicide',
                'Remove infected plant debris',
                'Improve field drainage',
                'Reduce plant density'
            ],
            prevention: [
                'Use resistant varieties',
                'Balanced fertilizer application',
                'Proper water management',
                'Crop rotation'
            ]
        },
        borer: {
            name: 'Stem Borer',
            scientific: 'Scirpophaga incertulas',
            icon: '🐛',
            description: 'Insect pest that bores into plant stems',
            symptoms: ['Dead hearts', 'White ears', 'Holes in stems', 'Wilting'],
            treatment: [
                'Apply Chlorantraniliprole',
                'Use pheromone traps',
                'Release Trichogramma parasites',
                'Remove and destroy affected plants'
            ],
            prevention: [
                'Synchronous planting',
                'Avoid staggered planting',
                'Use light traps',
                'Maintain field hygiene'
            ]
        },
        blight: {
            name: 'Bacterial Blight',
            scientific: 'Xanthomonas oryzae',
            icon: '🦠',
            description: 'Bacterial disease causing leaf streaks and wilting',
            symptoms: ['Water-soaked lesions', 'Yellow streaks', 'Wilting', 'Leaf burning'],
            treatment: [
                'Apply copper-based bactericide',
                'Remove infected plants',
                'Improve drainage',
                'Use clean tools'
            ],
            prevention: [
                'Use certified disease-free seeds',
                'Avoid wounds during cultivation',
                'Proper field sanitation',
                'Balanced nutrition'
            ]
        },
        whitefly: {
            name: 'Whitefly',
            scientific: 'Bemisia tabaci',
            icon: '🦋',
            description: 'Small white flying insects that transmit viruses',
            symptoms: ['Yellowing leaves', 'Sticky honeydew', 'Sooty mold', 'Stunted growth'],
            treatment: [
                'Use yellow sticky traps',
                'Apply neem oil',
                'Use reflective mulches',
                'Systemic insecticides if needed'
            ],
            prevention: [
                'Use virus-resistant varieties',
                'Remove weeds around fields',
                'Use physical barriers',
                'Monitor regularly'
            ]
        },
        rust: {
            name: 'Rust Disease',
            scientific: 'Puccinia species',
            icon: '🍂',
            description: 'Fungal disease causing orange-red pustules',
            symptoms: ['Orange-red pustules', 'Yellowing leaves', 'Premature leaf drop', 'Reduced yield'],
            treatment: [
                'Apply Propiconazole fungicide',
                'Remove infected plant debris',
                'Improve air circulation',
                'Use resistant varieties'
            ],
            prevention: [
                'Plant resistant varieties',
                'Proper crop rotation',
                'Avoid late sowing',
                'Balanced fertilization'
            ]
        }
    };
    
    const problem = problemData[problemType];
    if (!problem) return;
    
    showProblemModal(problem);
};

function setupModal() {
    const modal = document.getElementById('problemModal');
    const closeBtn = modal?.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProblemModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeProblemModal();
            }
        });
    }
}

function showProblemModal(problem) {
    const modal = document.getElementById('problemModal');
    const modalContent = document.getElementById('problemModalContent');
    
    if (!modal || !modalContent) return;
    
    const modalHTML = `
        <div class="problem-detail">
            <div class="problem-header">
                <div class="problem-icon-large">${problem.icon}</div>
                <div class="problem-info">
                    <h3>${problem.name}</h3>
                    <p class="scientific-name">${problem.scientific}</p>
                    <p class="problem-description">${problem.description}</p>
                </div>
            </div>
            
            <div class="problem-sections">
                <div class="section">
                    <h4>🔍 Symptoms</h4>
                    <ul>
                        ${problem.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="section treatment-section">
                    <h4>💊 Treatment Steps</h4>
                    <ol>
                        ${problem.treatment.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
                
                <div class="section prevention-section">
                    <h4>🛡️ Prevention Methods</h4>
                    <ul>
                        ${problem.prevention.map(method => `<li>${method}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="closeProblemModal()">Close</button>
                <button class="btn btn-secondary" onclick="contactExpertForProblem('${problem.name}')">Contact Expert</button>
            </div>
        </div>
    `;
    
    modalContent.innerHTML = modalHTML;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

window.closeProblemModal = function() {
    const modal = document.getElementById('problemModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
};

window.contactExpertForProblem = function(problemName) {
    // Save problem context and redirect to expert contact page
    localStorage.setItem('expertContactContext', JSON.stringify({
        problemType: 'pest-disease',
        problemName: problemName,
        timestamp: new Date().toISOString()
    }));
    
    window.location.href = 'expert-contact.html';
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'pest-disease.html') {
        initializePestDisease();
    }
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializePestDisease,
        getDiagnosis,
        showProblemDetails
    };
}