// ===== LOT DATA =====
// In production, this would be loaded from an external JSON file
const LOT_DATA = {
    "LOT-001": {
        status: "Available",
        price: "$45,000",
        area_sqft: "7,500 sq ft",
        area_sqm: "697 sq m",
        images: {
            plan: "https://via.placeholder.com/600x400/4299e1/ffffff?text=LOT-001+Plan",
            location: "https://via.placeholder.com/300x200/48bb78/ffffff?text=Location",
            zoom: "https://via.placeholder.com/300x200/ed8936/ffffff?text=Zoom",
            profile: "https://via.placeholder.com/600x300/9f7aea/ffffff?text=Profile+A"
        },
        mapbox: "https://www.google.com/maps/search/?api=1&query=37.7749,-122.4194",
        pdf: "#",
        videos: {
            northshore: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            ridgeline: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            southshore: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        }
    },
    "LOT-002": {
        status: "Reserved",
        price: "$52,000",
        area_sqft: "8,200 sq ft",
        area_sqm: "762 sq m",
        images: {
            plan: "https://via.placeholder.com/600x400/4299e1/ffffff?text=LOT-002+Plan",
            location: "https://via.placeholder.com/300x200/48bb78/ffffff?text=Location",
            zoom: "https://via.placeholder.com/300x200/ed8936/ffffff?text=Zoom",
            profile: "https://via.placeholder.com/600x300/9f7aea/ffffff?text=Profile+A"
        },
        mapbox: "https://www.google.com/maps/search/?api=1&query=37.7750,-122.4195",
        pdf: "#",
        videos: {
            northshore: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            ridgeline: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            southshore: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        }
    },
    "LOT-023": {
        status: "Available",
        price: "$67,500",
        area_sqft: "9,500 sq ft",
        area_sqm: "883 sq m",
        images: {
            plan: "https://via.placeholder.com/600x400/4299e1/ffffff?text=LOT-023+Plan",
            location: "https://via.placeholder.com/300x200/48bb78/ffffff?text=Location",
            zoom: "https://via.placeholder.com/300x200/ed8936/ffffff?text=Zoom",
            profile: "https://via.placeholder.com/600x300/9f7aea/ffffff?text=Profile+A"
        },
        mapbox: "https://www.google.com/maps/search/?api=1&query=37.7755,-122.4200",
        pdf: "#",
        videos: {
            northshore: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            ridgeline: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            southshore: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        }
    }
};

// ===== MAIN APPLICATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the lot page (has lot.html in URL)
    if (window.location.pathname.includes('lot.html')) {
        initLotPage();
    }
});

function initLotPage() {
    // Get lot ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    let lotId = urlParams.get('id');
    
    // Default to LOT-001 if no ID provided
    if (!lotId) {
        lotId = 'LOT-001';
    }
    
    // Load lot data
    loadLotData(lotId);
}

function loadLotData(lotId) {
    // Show loading, hide content and error
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('content').classList.add('hidden');
    document.getElementById('error').classList.add('hidden');
    
    // Simulate network delay (remove in production)
    setTimeout(() => {
        const lotData = LOT_DATA[lotId];
        
        if (lotData) {
            // Found the lot - display it
            displayLotData(lotId, lotData);
        } else {
            // Lot not found - show error
            showError(`Lot ${lotId} not found`);
        }
    }, 500); // 500ms delay to show loading state
}

function displayLotData(lotId, data) {
    // Update page title
    document.title = `Lot ${lotId} - Details`;
    
    // Update header
    document.getElementById('lot-number').textContent = lotId;
    
    // Update status with appropriate styling
    const statusEl = document.getElementById('status');
    statusEl.textContent = data.status;
    
    // Remove any existing status classes and add the correct one
    statusEl.classList.remove('status-available', 'status-reserved');
    if (data.status === 'Available') {
        statusEl.classList.add('status-available');
    } else {
        statusEl.classList.add('status-reserved');
    }
    
    // Update price and area
    document.getElementById('price').textContent = data.price;
    document.getElementById('area-sqft').textContent = data.area_sqft;
    document.getElementById('area-sqm').textContent = data.area_sqm;
    
    // Update images
    document.getElementById('plan-image').src = data.images.plan;
    document.getElementById('plan-image').alt = `Lot ${lotId} Plan`;
    
    document.getElementById('location-image').src = data.images.location;
    document.getElementById('location-image').alt = `Lot ${lotId} Location`;
    
    document.getElementById('zoom-image').src = data.images.zoom;
    document.getElementById('zoom-image').alt = `Lot ${lotId} Zoom`;
    
    document.getElementById('profile-image').src = data.images.profile;
    document.getElementById('profile-image').alt = `Lot ${lotId} Profile A`;
    
    // Set up map button
    document.getElementById('map-button').onclick = function() {
        window.open(data.mapbox, '_blank');
    };
    
    // Set up PDF button
    document.getElementById('pdf-button').onclick = function() {
        window.open(data.pdf, '_blank');
    };
    
    // Set up video buttons
    document.getElementById('video-northshore').onclick = function() {
        window.open(data.videos.northshore, '_blank');
    };
    document.getElementById('video-ridgeline').onclick = function() {
        window.open(data.videos.ridgeline, '_blank');
    };
    document.getElementById('video-southshore').onclick = function() {
        window.open(data.videos.southshore, '_blank');
    };
    
    // Hide loading, show content
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('content').classList.remove('hidden');
}

function showError(message) {
    document.getElementById('loading').classList.add('hidden');
    
    const errorEl = document.getElementById('error');
    errorEl.textContent = '❌ ' + message;
    errorEl.classList.remove('hidden');
}