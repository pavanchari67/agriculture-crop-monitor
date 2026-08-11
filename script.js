// ===== 1. FLOATING LEAVES =====
function createLeaves() {
    const leafCount = 18;
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'bg-leaf';
        const size = Math.random() * 22 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 20;
        const opacity = Math.random() * 0.5 + 0.1;

        leaf.style.left = left + 'vw';
        leaf.style.width = size + 'px';
        leaf.style.height = size * 1.1 + 'px';
        leaf.style.animationDuration = duration + 's';
        leaf.style.animationDelay = '-' + delay + 's';
        leaf.style.opacity = opacity;
        leaf.style.zIndex = 0;
        document.body.appendChild(leaf);
    }
}
createLeaves();

// ===== 2. UPLOAD / PREVIEW =====
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const previewContainer = document.getElementById('previewContainer');
const previewImage = document.getElementById('previewImage');
const removeBtn = document.getElementById('removeBtn');
const uploadContent = document.getElementById('uploadContent');

let uploadedFile = null;

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
        handleFile(files[0]);
    }
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
        handleFile(fileInput.files[0]);
    }
});

function handleFile(file) {
    uploadedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImage.src = e.target.result;
        previewContainer.style.display = 'block';
        uploadContent.style.display = 'none';
        dropZone.style.minHeight = 'auto';
        dropZone.style.padding = '20px';
    };
    reader.readAsDataURL(file);
}

removeBtn.addEventListener('click', () => {
    uploadedFile = null;
    previewImage.src = '';
    previewContainer.style.display = 'none';
    uploadContent.style.display = 'block';
    fileInput.value = '';
    document.getElementById('cropNameInput').value = '';
});

// ===== 3. GPS LOCATION =====
document.getElementById('gpsBtn').addEventListener('click', () => {
    const locInput = document.getElementById('locationInput');
    if (!navigator.geolocation) {
        locInput.value = 'Geolocation not supported';
        return;
    }
    locInput.value = 'Detecting...';
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude.toFixed(3);
            const lng = pos.coords.longitude.toFixed(3);
            locInput.value = `${lat}°, ${lng}°`;
        },
        () => {
            locInput.value = 'Could not detect location';
        }
    );
});

// ===== 4. WEATHER DATA & ORB =====
const weatherData = {
    temp: 30,
    humidity: 68,
    rain: 20,
    wind: 11,
    uv: 5,
    cloud: 35
};

function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function isNight() {
    const hour = new Date().getHours();
    return (hour < 6 || hour >= 18);
}

function updateWeather() {
    // Simulate small changes
    weatherData.temp = clamp(weatherData.temp + (Math.random() * 2 - 1), 22, 38);
    weatherData.humidity = clamp(weatherData.humidity + (Math.random() * 6 - 3), 40, 95);
    weatherData.rain = clamp(weatherData.rain + (Math.random() * 10 - 5), 0, 100);
    weatherData.wind = clamp(weatherData.wind + (Math.random() * 4 - 2), 0, 40);
    weatherData.uv = clamp(Math.round(weatherData.uv + (Math.random() * 2 - 1)), 1, 10);
    weatherData.cloud = clamp(weatherData.cloud + (Math.random() * 8 - 4), 0, 100);

    // Update cards
    document.getElementById('weatherTemp').textContent = Math.round(weatherData.temp) + '°C';
    document.getElementById('tempSub').textContent = 'Feels ' + Math.round(weatherData.temp + 3) + '°C';
    document.getElementById('weatherHumidity').textContent = Math.round(weatherData.humidity) + '%';
    document.getElementById('humiditySub').textContent = weatherData.humidity > 75 ? 'High moisture' :
        weatherData.humidity > 50 ? 'Moderate' : 'Dry';
    document.getElementById('weatherRain').textContent = Math.round(weatherData.rain) + '%';
    document.getElementById('rainSub').textContent = weatherData.rain > 60 ? 'Rain likely' :
        weatherData.rain > 30 ? 'Showers possible' : 'Dry';
    document.getElementById('weatherWind').textContent = Math.round(weatherData.wind) + ' km/h';
    document.getElementById('windSub').textContent = weatherData.wind > 20 ? 'Strong breeze' :
        weatherData.wind > 10 ? 'Light breeze' : 'Calm';
    document.getElementById('weatherUV').textContent = Math.round(weatherData.uv);
    document.getElementById('uvSub').textContent = weatherData.uv > 8 ? 'Very high' :
        weatherData.uv > 6 ? 'High' : weatherData.uv > 3 ? 'Moderate' : 'Low';
    document.getElementById('weatherCloud').textContent = Math.round(weatherData.cloud) + '%';
    document.getElementById('cloudSub').textContent = weatherData.cloud > 60 ? 'Cloudy' :
        weatherData.cloud > 25 ? 'Partly cloudy' : 'Clear';

    // Update orb visual
    updateWeatherVisual();
}

function updateWeatherVisual() {
    const orb = document.getElementById('weatherOrb');
    const body = document.body;

    // Remove all weather state classes from body
    body.classList.remove('weather-sunny', 'weather-rainy', 'weather-cloudy', 'weather-night');

    let state;
    if (isNight()) {
        state = 'night';
    } else if (weatherData.rain > 60) {
        state = 'rainy';
    } else if (weatherData.cloud > 60) {
        state = 'cloudy';
    } else {
        state = 'sunny';
    }

    orb.classList.remove('sunny', 'rainy', 'cloudy', 'night');
    orb.classList.add(state);

    // Body classes for the full-screen glow
    body.classList.add('weather-' + state);

    // Toggle orb element visibility
    const sun = orb.querySelector('.sun');
    const moon = orb.querySelector('.moon');
    const stars = orb.querySelector('.stars');
    const rainDrops = orb.querySelector('.rain-drops');
    orb.querySelectorAll('.cloud').forEach(el => el.remove());

    if (state === 'sunny') {
        sun.style.display = 'block';
        if (moon) moon.style.display = 'none';
        if (stars) stars.style.display = 'none';
        if (rainDrops) rainDrops.style.display = 'none';
    } else if (state === 'rainy') {
        sun.style.display = 'none';
        if (moon) moon.style.display = 'none';
        if (stars) stars.style.display = 'none';
        if (rainDrops) rainDrops.style.display = 'block';
        if (!orb.querySelector('.cloud')) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            orb.appendChild(cloud);
        }
    } else if (state === 'cloudy') {
        sun.style.display = 'none';
        if (moon) moon.style.display = 'none';
        if (stars) stars.style.display = 'none';
        if (rainDrops) rainDrops.style.display = 'none';
        if (!orb.querySelector('.cloud')) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            orb.appendChild(cloud);
        }
    } else if (state === 'night') {
        sun.style.display = 'none';
        if (moon) moon.style.display = 'block';
        if (stars) stars.style.display = 'block';
        if (rainDrops) rainDrops.style.display = 'none';
        orb.querySelectorAll('.cloud').forEach(el => el.remove());
    }
}

// Hover effect for sun: add body class to intensify glow
const orbContainer = document.getElementById('weatherOrbContainer');
orbContainer.addEventListener('mouseenter', () => document.body.classList.add('sun-hover'));
orbContainer.addEventListener('mouseleave', () => document.body.classList.remove('sun-hover'));

// ===== 5. DISEASE DATABASE =====
const diseaseDB = {
    'Leaf Rust': {
        icon: '🍂',
        severity: 'high',
        symptoms: [
            'Orange-brown spores on leaf surface',
            'Pustules on leaf underside',
            'Yellowing and premature leaf drop',
            'Stunted plant growth'
        ],
        organic: [
            'Spray neem oil (5ml/L) in early morning',
            'Remove & destroy infected leaves',
            'Avoid overhead irrigation',
            'Maintain proper plant spacing'
        ],
        chemical: [
            'Propiconazole 25% EC @ 1ml/L',
            'Mancozeb 75% WP @ 2g/L as preventive',
            'Repeat after 10-14 days if needed'
        ],
        timing: 'Safe to spray if rain probability < 50%. Spray at 7am or 5pm.'
    },
    'Powdery Mildew': {
        icon: '🌫️',
        severity: 'medium',
        symptoms: [
            'White powdery spots on leaves',
            'Yellowing around infected areas',
            'Curled and distorted young leaves',
            'Reduced photosynthesis'
        ],
        organic: [
            'Baking soda solution (5g/L) + liquid soap',
            'Milk spray (1:9 ratio) weekly',
            'Sulfur dust (apply at 85°F/29°C max)'
        ],
        chemical: [
            'Tridemorph (Calixin) @ 1ml/L',
            'Karathane (Dinocap) @ 5ml/10L',
            'Hexaconazole 5% SC @ 2ml/L'
        ],
        timing: 'Avoid spraying at above 30°C. Early morning or evening recommended.'
    },
    'Early Blight': {
        icon: '🍅',
        severity: 'high',
        symptoms: [
            'Dark brown ringed spots (target-like)',
            'Yellow halos around spots',
            'Leaf stems showing dark lesions',
            'Defoliation in severe cases'
        ],
        organic: [
            'Copper oxychloride 50% @ 2g/L',
            'Bacillus subtilis-based bio-fungicide',
            'Remove infected plant debris regularly'
        ],
        chemical: [
            'Mancozeb 75% WP @ 2g/L',
            'Chlorothalonil @ 2ml/L',
            'Azoxystrobin 23% SC @ 1ml/L (alternate)'
        ],
        timing: 'Rain within 24h will wash treatments off. Wait for dry window.'
    },
    'Bacterial Leaf Spot': {
        icon: '🦠',
        severity: 'medium',
        symptoms: [
            'Water-soaked spots turning dark brown',
            'Irregular circular lesions',
            'Leaf yellowing around spots',
            'Disease spreads in wet conditions'
        ],
        organic: [
            'Copper-based bio-fungicide spray',
            'Prune and remove infected foliage',
            'Avoid working in wet fields',
            'Use disease-free seeds'
        ],
        chemical: [
            'Streptomycin 9% + Tetracycline 1% @ 0.5g/L',
            'Copper hydroxide @ 2g/L',
            'Kasugamycin @ 1.5ml/L'
        ],
        timing: 'Best applied 6-12 hours before dry weather. Avoid before rain.'
    },
    'Downy Mildew': {
        icon: '🌧️',
        severity: 'high',
        symptoms: [
            'Yellow angular spots on upper leaf surface',
            'White fuzzy growth on leaf underside',
            'Leaves turn brown and die',
            'Spreads rapidly in high humidity'
        ],
        organic: [
            'Potassium bicarbonate @ 2.5g/L',
            'Compost tea spray as preventive',
            'Ensure proper field drainage',
            'Stake plants for air circulation'
        ],
        chemical: [
            'Metalaxyl 4% + Mancozeb 64% WP @ 2.5g/L',
            'Fosetyl-Al 80% WP @ 2g/L',
            'Grow healthy with balanced nutrition'
        ],
        timing: 'High humidity + rain >60%? Wait 24-48h. Dry window needed.'
    }
};

// ===== 6. AI ANALYSIS =====
const analyzeBtn = document.getElementById('analyzeBtn');
const cropList = ['Tomato', 'Potato', 'Maize', 'Wheat', 'Rice', 'Soybean', 'Cotton', 'Onion', 'Chilli', 'Brinjal'];

function getWeatherAdvisory() {
    const advices = [];
    const w = weatherData;

    if (w.rain > 60) {
        advices.push({
            type: 'warning',
            text: '🌧️ Heavy rain (60%+) expected soon. Spaying now would be wasted — wait for a dry window.'
        });
    } else if (w.rain > 30) {
        advices.push({
            type: 'info',
            text: '🌦️ 30-60% rain chance. Spray within the next 6 hours for best results.'
        });
    } else {
        advices.push({
            type: 'success',
            text: '☀️ Low rain chance. Excellent conditions for treatment application within 12-24h.'
        });
    }

    if (w.wind > 25) {
        advices.push({
            type: 'warning',
            text: '💨 Wind is high (' + Math.round(w.wind) + ' km/h). Risk of spray drift — avoid application.'
        });
    } else if (w.wind > 15) {
        advices.push({
            type: 'info',
            text: '💨 Moderate wind (' + Math.round(w.wind) + ' km/h). Use a coarser spray nozzle.'
        });
    } else {
        advices.push({
            type: 'success',
            text: '💨 Light winds (' + Math.round(w.wind) + ' km/h). Ideal for spraying.'
        });
    }

    if (w.temp > 35) {
        advices.push({
            type: 'warning',
            text: '🌡️ Temperature above 35°C. Spray during cooler evening hours to avoid leaf burn.'
        });
    } else if (w.temp > 30) {
        advices.push({
            type: 'info',
            text: '🌡️ Warm (' + Math.round(w.temp) + '°C). Prefer early morning or late evening spraying.'
        });
    } else {
        advices.push({
            type: 'success',
            text: '🌡️ Moderate temperature (' + Math.round(w.temp) + '°C). Safe for spraying anytime.'
        });
    }

    return advices;
}

function analyzeCrop() {
    if (!uploadedFile) {
        alert('🌱 Please upload a leaf photo first!');
        return;
    }

    analyzeBtn.classList.add('loading');
    analyzeBtn.textContent = '🔬 AI Analyzing...';

    setTimeout(() => {
        const diseaseNames = Object.keys(diseaseDB);
        const randomIdx = Math.floor(Math.random() * diseaseNames.length);
        const diseaseName = diseaseNames[randomIdx];
        const disease = diseaseDB[diseaseName];
        const confidence = Math.floor(Math.random() * 9 + 88);

        const detectedCrop = cropList[Math.floor(Math.random() * cropList.length)];
        const cropInput = document.getElementById('cropNameInput');
        cropInput.value = detectedCrop;
        cropInput.readOnly = false;
        cropInput.focus({ preventScroll: true });

        let severityClass = 'severity-medium';
        let severityText = 'Medium';
        if (disease.severity === 'high') {
            severityClass = 'severity-high';
            severityText = 'High Threat';
        } else if (disease.severity === 'low') {
            severityClass = 'severity-low';
            severityText = 'Low';
        }

        const advisoryItems = getWeatherAdvisory().map(a =>
            `<div class="advisory-item" style="border-left-color:${a.type==='success'?'var(--success,#4CAF50)':a.type==='warning'?'var(--warning,#FF9800)':'var(--info,#2196F3)'}">${a.text}</div>`
        ).join('');

        const html = `
            <div class="results-container">
                <div class="results-header">
                    <div class="diagnosis">
                        <div class="icon-badge">${disease.icon}</div>
                        <div>
                            <h3>${diseaseName}</h3>
                            <div class="severity-indicator ${severityClass}">
                                <span>${severityText}</span>
                                <div class="severity-dots">
                                    ${'<span style="background:currentColor"></span>'.repeat(disease.severity==='high'?3:disease.severity==='medium'?2:1)}
                                    ${'<span style="background:rgba(255,255,255,0.2)"></span>'.repeat(disease.severity==='high'?0:disease.severity==='medium'?1:2)}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="confidence">
                        <div class="confidence-label">Detection Confidence</div>
                        <div class="confidence-value">${confidence}%</div>
                        <div class="confidence-bar">
                            <div class="confidence-fill" style="width:${confidence}%"></div>
                        </div>
                    </div>
                </div>
                <div class="results-body">
                    <div class="result-grid">
                        <div class="result-card">
                            <h4>🔍 Symptoms</h4>
                            <ul>
                                ${disease.symptoms.map(s => `<li>${s}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="result-card">
                            <h4>🌿 Organic Treatment</h4>
                            <ul>
                                ${disease.organic.map(s => `<li>${s}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="result-card">
                            <h4>🧪 Chemical Treatment</h4>
                            <ul>
                                ${disease.chemical.map(s => `<li>${s}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="result-card">
                            <h4>📌 Key Notes</h4>
                            <ul>
                                <li>Re-inspect crop after 7 days</li>
                                <li>Keep weed pressure low around beds</li>
                                <li>Wear protective gear when spraying</li>
                                <li>Rotate chemical & organic solutions</li>
                            </ul>
                        </div>
                    </div>
                    <div class="weather-advisory">
                        <h4>⛅ Weather-Safe Spray Timing</h4>
                        <div class="advisory-list">
                            ${advisoryItems}
                        </div>
                        <div style="margin-top:16px;padding:12px;background:rgba(255,255,255,0.04);border-radius:10px;font-size:0.9rem;color:var(--text-dim);border:1px solid rgba(255,255,255,0.06);">
                            ⏱ <b>Best spraying window:</b> ${disease.timing}
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('resultsContainer').innerHTML = html;
        document.getElementById('emptyState').style.display = 'none';
        analyzeBtn.classList.remove('loading');
        analyzeBtn.textContent = '🔍 Analyze Crop Health';

        setTimeout(() => {
            document.getElementById('advisory').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);

        requestAnimationFrame(() => {
            const fill = document.querySelector('.confidence-fill');
            if (fill) {
                setTimeout(() => { fill.style.width = confidence + '%'; }, 100);
            }
        });

    }, 2600);
}

analyzeBtn.addEventListener('click', analyzeCrop);

// ===== 7. SIGN-IN MODAL =====
const modalOverlay = document.getElementById('modalOverlay');
const signinBtn = document.getElementById('signinBtn');
const modalClose = document.getElementById('modalClose');
const googleBtn = document.getElementById('googleBtn');
const mobileSigninBtn = document.getElementById('mobileSigninBtn');
const mobileInput = document.getElementById('mobileInput');
const switchToSignup = document.getElementById('switchToSignup');

signinBtn.addEventListener('click', () => modalOverlay.classList.add('show'));
modalClose.addEventListener('click', () => modalOverlay.classList.remove('show'));
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('show');
});

googleBtn.addEventListener('click', () => {
    alert('🔵 Google Sign-In: This would redirect to Google OAuth in a real app.');
    modalOverlay.classList.remove('show');
});

mobileSigninBtn.addEventListener('click', () => {
    const value = mobileInput.value.trim();
    if (value === '') {
        alert('📱 Please enter a valid mobile number.');
    } else {
        alert(`📱 Signing in with ${value}`);
        modalOverlay.classList.remove('show');
    }
});

switchToSignup.addEventListener('click', () => {
    document.querySelector('.modal-header h2').textContent = 'Create Account';
    document.querySelector('.modal-header p').textContent = 'Sign up with your mobile or Google';
    switchToSignup.textContent = 'Already have an account? Sign in';
    switchToSignup.id = 'switchToLogin';
    switchToSignup.addEventListener('click', () => location.reload());
});

// ===== 8. INITIAL WEATHER + UPDATE =====
updateWeather();
setInterval(updateWeather, 3000);

// ===== 9. SMOOTH SCROLL =====
document.querySelectorAll('.nav-links a:not(.signin-btn)').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});