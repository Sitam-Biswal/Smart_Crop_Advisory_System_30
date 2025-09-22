// Market Prices JavaScript

function initializeMarketPrices() {
    setupMarketFilters();
    loadMarketData();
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
    loadPriceTable();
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
        { name: 'Wheat', varieties: ['Lokwan', 'Sharbati'], category: 'cereals' },
        { name: 'Maize', varieties: ['Yellow', 'White'], category: 'cereals' },
        { name: 'Tur Dal', varieties: ['Red Gram'], category: 'pulses' },
        { name: 'Moong Dal', varieties: ['Green Gram'], category: 'pulses' },
        { name: 'Tomato', varieties: ['Hybrid', 'Local'], category: 'vegetables' },
        { name: 'Onion', varieties: ['Red', 'White'], category: 'vegetables' },
        { name: 'Potato', varieties: ['Local'], category: 'vegetables' },
        { name: 'Mango', varieties: ['Alphonso'], category: 'fruits' },
        { name: 'Turmeric', varieties: ['Salem'], category: 'spices' }
    ];
    
    const priceData = [];
    
    crops.forEach(crop => {
        crop.varieties.forEach(variety => {
            const basePrice = Math.round(Math.random() * 2000 + 1000);
            const variation = Math.round(basePrice * 0.1);
            
            priceData.push({
                crop: crop.name,
                variety: variety,
                category: crop.category,
                unit: crop.category === 'vegetables' || crop.category === 'fruits' ? 'per kg' : 'per quintal',
                minPrice: basePrice - variation,
                maxPrice: basePrice + variation,
                modalPrice: basePrice,
                change: Math.round((Math.random() - 0.5) * 200)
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
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'market-prices.html') {
        initializeMarketPrices();
    }
});