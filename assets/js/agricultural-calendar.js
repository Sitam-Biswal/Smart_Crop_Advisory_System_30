// Agricultural Calendar JavaScript

function initializeAgriculturalCalendar() {
    setupCalendarControls();
    loadCurrentMonthActivities();
    initializeSeasonalCalendar();
    loadCropTimeline();
    loadUpcomingReminders();
}

function setupCalendarControls() {
    const regionSelect = document.getElementById('regionSelect');
    const cropFilterSelect = document.getElementById('cropFilterSelect');
    
    if (regionSelect) {
        regionSelect.addEventListener('change', function() {
            updateCalendarForRegion(this.value);
        });
    }
    
    if (cropFilterSelect) {
        cropFilterSelect.addEventListener('change', function() {
            filterCalendarByCrop(this.value);
        });
    }
}

function loadCurrentMonthActivities() {
    const currentActivities = document.getElementById('currentActivities');
    if (!currentActivities) return;
    
    const currentMonth = new Date().getMonth();
    const activities = getCurrentMonthActivities(currentMonth);
    
    displayCurrentActivities(activities);
}

function getCurrentMonthActivities(month) {
    // Month activities database (0-indexed months)
    const monthlyActivities = {
        0: [ // January
            {
                title: 'Wheat Harvesting',
                type: 'harvest',
                description: 'Harvest mature wheat crops. Check for proper grain moisture content.',
                crops: ['wheat', 'barley'],
                region: 'north'
            },
            {
                title: 'Summer Crop Preparation',
                type: 'sowing',
                description: 'Prepare fields for summer crops like fodder maize and vegetables.',
                crops: ['maize', 'vegetables'],
                region: 'all'
            }
        ],
        1: [ // February
            {
                title: 'Mustard Harvesting',
                type: 'harvest',
                description: 'Harvest mustard crop when pods turn yellowish-brown.',
                crops: ['mustard'],
                region: 'north'
            },
            {
                title: 'Cotton Field Preparation',
                type: 'maintenance',
                description: 'Prepare fields for cotton planting by deep plowing.',
                crops: ['cotton'],
                region: 'central'
            }
        ],
        5: [ // June
            {
                title: 'Rice Transplanting',
                type: 'sowing',
                description: 'Transplant rice seedlings in well-puddled fields.',
                crops: ['rice'],
                region: 'all'
            },
            {
                title: 'Maize Sowing',
                type: 'sowing',
                description: 'Sow maize with onset of monsoon.',
                crops: ['maize'],
                region: 'all'
            }
        ]
    };
    
    return monthlyActivities[month] || [
        {
            title: 'Regular Field Monitoring',
            type: 'maintenance',
            description: 'Monitor crops for pests, diseases, and nutritional deficiencies.',
            crops: ['all'],
            region: 'all'
        }
    ];
}

function displayCurrentActivities(activities) {
    const currentActivities = document.getElementById('currentActivities');
    
    const activitiesHTML = activities.map(activity => `
        <div class="activity-card ${activity.type}">
            <div class="activity-header">
                <div class="activity-icon">${getActivityIcon(activity.type)}</div>
                <div class="activity-title">
                    <h4>${activity.title}</h4>
                    <p class="activity-date">${getCurrentMonthName()}</p>
                </div>
            </div>
            <p class="activity-description">${activity.description}</p>
        </div>
    `).join('');
    
    currentActivities.innerHTML = activitiesHTML;
}

function getActivityIcon(type) {
    const icons = {
        'sowing': '🌱',
        'harvest': '🌾',
        'maintenance': '🔧'
    };
    return icons[type] || '📋';
}

function getCurrentMonthName() {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
    return months[new Date().getMonth()];
}

function initializeSeasonalCalendar() {
    // Show Kharif season by default
    showSeason('kharif');
}

window.showSeason = function(season) {
    // Update active tab
    document.querySelectorAll('.season-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    const seasonContent = document.getElementById('seasonContent');
    const seasonData = getSeasonData(season);
    
    displaySeasonContent(seasonData, seasonContent);
};

function getSeasonData(season) {
    const seasons = {
        kharif: {
            name: 'Kharif Season',
            period: 'June - October',
            description: 'Monsoon season crops',
            crops: [
                { name: 'Rice', timing: 'Jun-Oct', yield: '40-50 qtl/acre' },
                { name: 'Cotton', timing: 'Jun-Dec', yield: '15-25 qtl/acre' },
                { name: 'Sugarcane', timing: 'Jun-Dec', yield: '400-600 qtl/acre' },
                { name: 'Maize', timing: 'Jun-Sep', yield: '30-45 qtl/acre' }
            ]
        },
        rabi: {
            name: 'Rabi Season',
            period: 'November - March',
            description: 'Winter season crops',
            crops: [
                { name: 'Wheat', timing: 'Nov-Mar', yield: '25-35 qtl/acre' },
                { name: 'Mustard', timing: 'Nov-Feb', yield: '8-12 qtl/acre' },
                { name: 'Potato', timing: 'Nov-Feb', yield: '150-200 qtl/acre' },
                { name: 'Onion', timing: 'Nov-Mar', yield: '150-250 qtl/acre' }
            ]
        },
        summer: {
            name: 'Summer Season',
            period: 'April - May',
            description: 'Summer season crops',
            crops: [
                { name: 'Fodder Maize', timing: 'Apr-Jun', yield: '200-300 qtl/acre' },
                { name: 'Summer Vegetables', timing: 'Apr-Jun', yield: 'Variable' },
                { name: 'Fodder Sorghum', timing: 'Apr-Jul', yield: '150-250 qtl/acre' }
            ]
        }
    };
    
    return seasons[season];
}

function displaySeasonContent(seasonData, container) {
    const contentHTML = `
        <div class="season-info">
            <div class="season-card">
                <h4>${seasonData.name}</h4>
                <p><strong>Period:</strong> ${seasonData.period}</p>
                <p>${seasonData.description}</p>
                <ul class="crop-list">
                    ${seasonData.crops.map(crop => `
                        <li>
                            <span>${crop.name}</span>
                            <span class="crop-timing">${crop.timing}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;
    
    container.innerHTML = contentHTML;
}

function loadCropTimeline() {
    const timeline = document.getElementById('cropTimeline');
    if (!timeline) return;
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                   'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const activities = [
        { month: 0, activity: 'Wheat Harvest', type: 'harvest' },
        { month: 1, activity: 'Field Prep', type: 'maintenance' },
        { month: 2, activity: 'Summer Sowing', type: 'sowing' },
        { month: 5, activity: 'Rice Sowing', type: 'sowing' },
        { month: 6, activity: 'Kharif Care', type: 'maintenance' },
        { month: 9, activity: 'Kharif Harvest', type: 'harvest' },
        { month: 10, activity: 'Rabi Sowing', type: 'sowing' }
    ];
    
    const timelineHTML = months.map((month, index) => {
        const monthActivities = activities.filter(a => a.month === index);
        
        return `
            <div class="timeline-item">
                <div class="timeline-month">${month}</div>
                <div class="timeline-activities">
                    ${monthActivities.map(activity => `
                        <span class="activity ${activity.type}">${activity.activity}</span>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
    
    timeline.innerHTML = timelineHTML;
}

function loadUpcomingReminders() {
    const remindersList = document.getElementById('remindersList');
    if (!remindersList) return;
    
    const reminders = [
        {
            title: 'Fertilizer Application',
            description: 'Apply balanced fertilizer to wheat crops',
            date: '5 days',
            priority: 'high'
        },
        {
            title: 'Pest Monitoring',
            description: 'Check crops for pest damage and take preventive measures',
            date: '1 week',
            priority: 'medium'
        },
        {
            title: 'Irrigation Schedule',
            description: 'Water the newly transplanted seedlings',
            date: '2 days',
            priority: 'high'
        }
    ];
    
    const remindersHTML = reminders.map(reminder => `
        <div class="reminder-card">
            <div class="reminder-header">
                <h4 class="reminder-title">${reminder.title}</h4>
                <span class="reminder-date">In ${reminder.date}</span>
            </div>
            <p class="reminder-description">${reminder.description}</p>
        </div>
    `).join('');
    
    remindersList.innerHTML = remindersHTML;
}

function updateCalendarForRegion(region) {
    // Reload activities based on selected region
    loadCurrentMonthActivities();
}

function filterCalendarByCrop(cropType) {
    // Filter displayed activities based on crop type
    loadCurrentMonthActivities();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'agricultural-calendar.html') {
        initializeAgriculturalCalendar();
    }
});