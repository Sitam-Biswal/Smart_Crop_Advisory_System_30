// Market Prices JavaScript

function initializeMarketPrices() {
    setupMarketFilters();
    loadMarketData();
    setupPriceChart();
    loadMarketTips();
}

function setupMarketFilters() {
    const marketSelect = document.getElementById('marketSelect');
    const categorySelect = document.getElementById('categorySelect');
    
    if (marketSelect) {
        marketSelect.addEventListener('change', function() {
            filterMarketData();
        });
    }
    
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            filterMarketData();
        });
    }
}

function loadMarketData() {
    updatePriceHighlights();
    loadPriceTable();
}

function updatePriceHighlights() {
    // Price highlights are already in the HTML, but we can make them dynamic
    const highlights = [
        { crop: 'Rice', price: 2400, change: 200, trend: 'up', unit: 'quintal' },
        { crop: 'Wheat', price: 2100, change: -150, trend: 'down', unit: 'quintal' },
        { crop: 'Tomato', price: 45, change: 2, trend: 'stable', unit: 'kg' }
    ];
    
    // This would update the existing highlights with real-time data
}

function loadPriceTable() {
    const tableBody = document.getElementById('priceTableBody');
    if (!tableBody) return;
    
    const marketData = generateMarketPriceData();
    displayPriceTable(marketData);
}

function generateMarketPriceData() {
    const crops = [
        { name: 'Rice', varieties: ['Basmati', 'IR-64', 'Sona Masuri'], category: 'cereals' },
        { name: 'Wheat', varieties: ['Lokwan', 'Sharbati', 'Bansi'], category: 'cereals' },
        { name: 'Maize', varieties: ['Yellow', 'White', 'Sweet'], category: 'cereals' },
        { name: 'Tur Dal', varieties: ['Red Gram', 'Arhar'], category: 'pulses' },
        { name: 'Moong Dal', varieties: ['Green Gram'], category: 'pulses' },
        { name: 'Chana Dal', varieties: ['Bengal Gram'], category: 'pulses' },
        { name: 'Tomato', varieties: ['Hybrid', 'Local'], category: 'vegetables' },
        { name: 'Onion', varieties: ['Red', 'White', 'Bellary'], category: 'vegetables' },
        { name: 'Potato', varieties: ['Chipsona', 'Kufri Jyoti'], category: 'vegetables' },
        { name: 'Cabbage', varieties: ['Local', 'Hybrid'], category: 'vegetables' },
        { name: 'Mango', varieties: ['Alphonso', 'Banganpalli'], category: 'fruits' },
        { name: 'Banana', varieties: ['Robusta', 'Poovan'], category: 'fruits' },
        { name: 'Turmeric', varieties: ['Salem', 'Erode'], category: 'spices' },
        { name: 'Coriander', varieties: ['Local'], category: 'spices' }
    ];
    
    const priceData = [];
    
    crops.forEach(crop => {
        crop.varieties.forEach(variety => {
            const basePrice = Math.round(Math.random() * 3000 + 500);
            const variation = Math.round(basePrice * 0.1);
            
            priceData.push({
                crop: crop.name,
                variety: variety,
                category: crop.category,
                unit: crop.category === 'vegetables' || crop.category === 'fruits' ? 'per kg' : 'per quintal',
                minPrice: basePrice - variation,
                maxPrice: basePrice + variation,
                modalPrice: basePrice,
                change: Math.round((Math.random() - 0.5) * 200),
                lastUpdated: new Date().toLocaleDateString('en-IN')
            });
        });
    });
    
    return priceData;
}

function displayPriceTable(data) {
    const tableBody = document.getElementById('priceTableBody');
    
    const tableHTML = data.map(item => {
        const trendClass = item.change > 0 ? 'trend-up' : item.change < 0 ? 'trend-down' : 'trend-stable';
        const trendSymbol = item.change > 0 ? '↗' : item.change < 0 ? '↘' : '→';
        const changeText = item.change !== 0 ? `${trendSymbol} ₹${Math.abs(item.change)}` : '→ Stable';
        
        return `
            <tr>
                <td>${item.crop}</td>
                <td>${item.variety}</td>
                <td>${item.unit}</td>
                <td>₹${item.minPrice}</td>
                <td>₹${item.maxPrice}</td>
                <td>₹${item.modalPrice}</td>
                <td class="${trendClass}">${changeText}</td>
            </tr>
        `;
    }).join('');
    
    tableBody.innerHTML = tableHTML;
}

function filterMarketData() {
    const marketSelect = document.getElementById('marketSelect');
    const categorySelect = document.getElementById('categorySelect');
    
    const selectedMarket = marketSelect ? marketSelect.value : 'bangalore';
    const selectedCategory = categorySelect ? categorySelect.value : 'all';
    
    // Generate filtered data based on selection
    let marketData = generateMarketPriceData();
    
    if (selectedCategory !== 'all') {
        marketData = marketData.filter(item => item.category === selectedCategory);
    }
    
    // Adjust prices based on market (simulation)
    const marketMultipliers = {
        'bangalore': 1.0,
        'salem': 0.9,
        'nashik': 1.1,
        'ludhiana': 0.95
    };
    
    const multiplier = marketMultipliers[selectedMarket] || 1.0;
    
    marketData = marketData.map(item => ({
        ...item,
        minPrice: Math.round(item.minPrice * multiplier),
        maxPrice: Math.round(item.maxPrice * multiplier),
        modalPrice: Math.round(item.modalPrice * multiplier)
    }));
    
    displayPriceTable(marketData);
    updatePriceHighlightsForMarket(selectedMarket, marketData);
}

function updatePriceHighlightsForMarket(market, data) {
    // Update the price highlights based on selected market
    const highlights = data.slice(0, 3).map(item => ({
        crop: item.crop,
        price: item.modalPrice,
        change: item.change,
        trend: item.change > 0 ? 'up' : item.change < 0 ? 'down' : 'stable',
        unit: item.unit
    }));
    
    // This would update the highlights section with new data
}

function setupPriceChart() {
    const canvas = document.getElementById('priceChart');
    if (!canvas) return;
    
    // Simple canvas-based chart simulation
    const ctx = canvas.getContext('2d');
    drawPriceChart(ctx, canvas.width, canvas.height);
}

function drawPriceChart(ctx, width, height) {
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Generate sample price data for last 30 days
    const days = 30;
    const priceData = [];
    let basePrice = 2000;
    
    for (let i = 0; i < days; i++) {
        basePrice += (Math.random() - 0.5) * 100;
        priceData.push(Math.max(1000, Math.min(3000, basePrice)));
    }
    
    // Chart dimensions
    const padding = 40;
    const chartWidth = width - (padding * 2);
    const chartHeight = height - (padding * 2);
    
    // Find min and max values
    const minPrice = Math.min(...priceData);
    const maxPrice = Math.max(...priceData);
    const priceRange = maxPrice - minPrice;
    
    // Draw background
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
        const y = padding + (i * chartHeight / 5);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Vertical grid lines
    for (let i = 0; i <= 6; i++) {
        const x = padding + (i * chartWidth / 6);
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
        ctx.stroke();
    }
    
    // Draw price line
    ctx.strokeStyle = '#2d6a3e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    priceData.forEach((price, index) => {
        const x = padding + (index * chartWidth / (days - 1));
        const y = padding + ((maxPrice - price) * chartHeight / priceRange);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw data points
    ctx.fillStyle = '#2d6a3e';
    priceData.forEach((price, index) => {
        const x = padding + (index * chartWidth / (days - 1));
        const y = padding + ((maxPrice - price) * chartHeight / priceRange);
        
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
    });
    
    // Draw labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    
    // Y-axis labels (prices)
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const y = padding + (i * chartHeight / 5);
        const price = maxPrice - (i * priceRange / 5);
        ctx.fillText('₹' + Math.round(price), padding - 10, y + 4);
    }
    
    // X-axis labels (days)
    ctx.textAlign = 'center';
    for (let i = 0; i <= 6; i++) {
        const x = padding + (i * chartWidth / 6);
        const daysAgo = Math.round((6 - i) * 5);
        ctx.fillText(daysAgo + 'd ago', x, height - padding + 20);
    }
    
    // Chart title
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Rice Price Trend (Last 30 Days)', width / 2, 20);
}

function loadMarketTips() {
    // Market tips are already in HTML, but can be made dynamic
    const tips = [
        {
            icon: '🎯',
            title: 'Right Timing',
            description: 'Sell during peak demand periods and festivals for better prices'
        },
        {
            icon: '📦',
            title: 'Quality & Grading',
            description: 'Proper cleaning, grading and packaging can increase prices by 15-20%'
        },
        {
            icon: '🚚',
            title: 'Transportation',
            description: 'Form farmer groups to reduce transportation costs and improve bargaining power'
        },
        {
            icon: '📊',
            title: 'Market Information',
            description: 'Stay updated with daily price information and market trends'
        }
    ];
    
    // These tips could be dynamically updated based on market conditions
}

// Price comparison functionality
window.comparePrices = function(crop) {
    // Show price comparison across different markets
    const markets = ['bangalore', 'salem', 'nashik', 'ludhiana'];
    const comparison = markets.map(market => ({
        market: market,
        price: Math.round(Math.random() * 1000 + 2000),
        trend: Math.random() > 0.5 ? 'up' : 'down'
    }));
    
    // Display comparison (this would typically be in a modal)
    console.log('Price comparison for', crop, ':', comparison);
};

// Price alert functionality
window.setPriceAlert = function(crop, targetPrice) {
    const alerts = loadFromStorage('priceAlerts') || [];
    
    alerts.push({
        crop: crop,
        targetPrice: targetPrice,
        createdDate: new Date().toISOString(),
        active: true
    });
    
    saveToStorage('priceAlerts', alerts);
    alert(`Price alert set for ${crop} at ₹${targetPrice}`);
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'market-prices.html') {
        initializeMarketPrices();
    }
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeMarketPrices,
        generateMarketPriceData,
        drawPriceChart
    };
}