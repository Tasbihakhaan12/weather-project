// ============================================
// WEATHER DATA — Pakistan & India
// ============================================
var weatherData = {

    // ---- PAKISTAN ----
    "karachi":         { country: "🇵🇰 Pakistan", temp: 34, condition: "Sunny",         emoji: "☀️",  humidity: "65%", wind: "18 km/h", feels: "37°C", tip: "☀️ Very hot! Drink lots of water and wear light, loose clothes." },
    "lahore":          { country: "🇵🇰 Pakistan", temp: 32, condition: "Cloudy",         emoji: "☁️",  humidity: "70%", wind: "12 km/h", feels: "33°C", tip: "☁️ Cloudy sky today. Keep a light jacket for the evening." },
    "islamabad":       { country: "🇵🇰 Pakistan", temp: 28, condition: "Rainy",          emoji: "🌧️", humidity: "85%", wind: "20 km/h", feels: "26°C", tip: "🌧️ Rainy day! Don't forget your umbrella before going out." },
    "rawalpindi":      { country: "🇵🇰 Pakistan", temp: 29, condition: "Partly Cloudy",  emoji: "⛅",  humidity: "72%", wind: "14 km/h", feels: "30°C", tip: "⛅ Pleasant weather. A nice day for an outdoor walk." },
    "faisalabad":      { country: "🇵🇰 Pakistan", temp: 33, condition: "Sunny",          emoji: "☀️",  humidity: "60%", wind: "10 km/h", feels: "36°C", tip: "☀️ Hot and dry. Stay hydrated and avoid midday sun." },
    "multan":          { country: "🇵🇰 Pakistan", temp: 38, condition: "Very Hot",        emoji: "🔥",  humidity: "45%", wind: "8 km/h",  feels: "42°C", tip: "🔥 Extreme heat! Stay indoors between 12pm–4pm." },
    "peshawar":        { country: "🇵🇰 Pakistan", temp: 31, condition: "Sunny",          emoji: "☀️",  humidity: "55%", wind: "15 km/h", feels: "32°C", tip: "☀️ Warm and sunny. Great for morning outdoor activities." },
    "quetta":          { country: "🇵🇰 Pakistan", temp: 24, condition: "Windy",          emoji: "🌬️", humidity: "50%", wind: "35 km/h", feels: "21°C", tip: "🌬️ Strong winds today! Wear a windbreaker when going out." },
    "hyderabad":       { country: "🇵🇰 Pakistan", temp: 35, condition: "Sunny",          emoji: "☀️",  humidity: "62%", wind: "16 km/h", feels: "38°C", tip: "☀️ Hot day. Use sunscreen and carry water with you." },
    "sukkur":          { country: "🇵🇰 Pakistan", temp: 39, condition: "Scorching",      emoji: "🔥",  humidity: "40%", wind: "9 km/h",  feels: "43°C", tip: "🔥 Dangerously hot! Avoid going outside if possible." },
    "sialkot":         { country: "🇵🇰 Pakistan", temp: 30, condition: "Humid",          emoji: "🌫️", humidity: "80%", wind: "11 km/h", feels: "34°C", tip: "💧 Very humid. Wear light breathable clothes today." },
    "gujranwala":      { country: "🇵🇰 Pakistan", temp: 31, condition: "Partly Cloudy",  emoji: "⛅",  humidity: "68%", wind: "13 km/h", feels: "33°C", tip: "⛅ Mild weather. Good day for outdoor plans." },
    "bahawalpur":      { country: "🇵🇰 Pakistan", temp: 37, condition: "Hot",            emoji: "🌞",  humidity: "42%", wind: "10 km/h", feels: "40°C", tip: "🌞 Very hot and dry. Drink plenty of water all day." },
    "sargodha":        { country: "🇵🇰 Pakistan", temp: 32, condition: "Sunny",          emoji: "☀️",  humidity: "58%", wind: "12 km/h", feels: "35°C", tip: "☀️ Sunny day. Avoid direct sun during noon hours." },
    "abbottabad":      { country: "🇵🇰 Pakistan", temp: 22, condition: "Cool & Breezy",  emoji: "🍃",  humidity: "65%", wind: "18 km/h", feels: "20°C", tip: "🍃 Cool and fresh! Perfect weather for a long walk." },
    "gwadar":          { country: "🇵🇰 Pakistan", temp: 33, condition: "Humid",          emoji: "🌊",  humidity: "75%", wind: "22 km/h", feels: "36°C", tip: "🌊 Coastal humidity is high. Keep yourself cool." },
    "larkana":         { country: "🇵🇰 Pakistan", temp: 38, condition: "Very Hot",       emoji: "🔥",  humidity: "38%", wind: "8 km/h",  feels: "41°C", tip: "🔥 Intense heat. Stay in shade and drink water." },
    "mirpur":          { country: "🇵🇰 Pakistan", temp: 27, condition: "Partly Cloudy",  emoji: "⛅",  humidity: "70%", wind: "12 km/h", feels: "28°C", tip: "⛅ Mild and pleasant. Enjoy your outdoor time." },

    // ---- INDIA ----
    "delhi":           { country: "🇮🇳 India", temp: 36, condition: "Sunny",         emoji: "☀️",  humidity: "50%", wind: "14 km/h", feels: "39°C", tip: "☀️ Hot Delhi day! Stay hydrated and use sunscreen." },
    "mumbai":          { country: "🇮🇳 India", temp: 30, condition: "Humid",         emoji: "🌫️", humidity: "88%", wind: "20 km/h", feels: "35°C", tip: "🌊 Very humid coastal weather. Wear light clothes." },
    "bangalore":       { country: "🇮🇳 India", temp: 26, condition: "Pleasant",      emoji: "🌤️", humidity: "60%", wind: "15 km/h", feels: "25°C", tip: "🌤️ Lovely weather! Perfect day for outdoor plans." },
    "chennai":         { country: "🇮🇳 India", temp: 33, condition: "Hot & Humid",   emoji: "🌡️", humidity: "82%", wind: "18 km/h", feels: "38°C", tip: "🌡️ Very hot and humid. Drink lots of water all day." },
    "kolkata":         { country: "🇮🇳 India", temp: 31, condition: "Cloudy",        emoji: "☁️",  humidity: "78%", wind: "12 km/h", feels: "34°C", tip: "☁️ Cloudy and muggy. Keep umbrella handy." },
    "ahmedabad":       { country: "🇮🇳 India", temp: 38, condition: "Very Hot",      emoji: "🔥",  humidity: "42%", wind: "10 km/h", feels: "42°C", tip: "🔥 Extreme heat. Stay indoors as much as possible." },
    "pune":            { country: "🇮🇳 India", temp: 27, condition: "Partly Cloudy", emoji: "⛅",  humidity: "65%", wind: "14 km/h", feels: "28°C", tip: "⛅ Nice weather. Great time for outdoor activity." },
    "jaipur":          { country: "🇮🇳 India", temp: 37, condition: "Hot",           emoji: "🌞",  humidity: "38%", wind: "11 km/h", feels: "40°C", tip: "🌞 Very hot and dry. Carry water everywhere you go." },
    "lucknow":         { country: "🇮🇳 India", temp: 33, condition: "Sunny",         emoji: "☀️",  humidity: "56%", wind: "13 km/h", feels: "36°C", tip: "☀️ Warm and sunny. Wear light breathable clothes." },
    "surat":           { country: "🇮🇳 India", temp: 31, condition: "Humid",         emoji: "🌫️", humidity: "80%", wind: "17 km/h", feels: "35°C", tip: "💧 Humid coastal city. Keep cool and hydrated." },
    "amritsar":        { country: "🇮🇳 India", temp: 30, condition: "Sunny",         emoji: "☀️",  humidity: "60%", wind: "12 km/h", feels: "32°C", tip: "☀️ Warm and bright. Great morning weather today." },
    "chandigarh":      { country: "🇮🇳 India", temp: 29, condition: "Breezy",        emoji: "🍃",  humidity: "62%", wind: "20 km/h", feels: "27°C", tip: "🍃 Cool breeze today. Comfortable outdoor weather." },
    "nagpur":          { country: "🇮🇳 India", temp: 35, condition: "Very Hot",      emoji: "🔥",  humidity: "48%", wind: "9 km/h",  feels: "38°C", tip: "🔥 One of India's hottest cities today. Stay cool!" },
    "patna":           { country: "🇮🇳 India", temp: 33, condition: "Sunny",         emoji: "☀️",  humidity: "66%", wind: "10 km/h", feels: "36°C", tip: "☀️ Hot and humid. Drink water regularly." },
    "indore":          { country: "🇮🇳 India", temp: 30, condition: "Cloudy",        emoji: "☁️",  humidity: "68%", wind: "13 km/h", feels: "32°C", tip: "☁️ Overcast sky. Rain possible in the evening." }
};


// ============================================
// MAIN FUNCTION — Get Weather
// ============================================
function getWeather() {

    var userInput = document.getElementById("city-input").value;

    // STRING METHOD: trim() — remove side spaces
    var trimmed = userInput.trim();

    // STRING METHOD: replace() — fix double spaces
    var fixed = trimmed.replace("  ", " ");

    // STRING METHOD: toLowerCase() — lowercase for matching
    var cityKey = fixed.toLowerCase();

    document.getElementById("error-msg").textContent = "";

    // STRING METHOD: length — check if empty
    if (cityKey.length === 0) {
        document.getElementById("error-msg").textContent = "⚠️ Please enter a city name!";
        return;
    }

    // Check if city exists
    if (!weatherData[cityKey]) {
        showAlert();
        return;
    }

    var data = weatherData[cityKey];

    // STRING METHOD: toUpperCase() — city name in capitals
    var cityUpper = cityKey.toUpperCase();

    // NUMBER METHOD: toFixed() — 1 decimal temperature
    var tempFormatted = Number(data.temp).toFixed(1);

    // NUMBER METHOD: Math.round() — rounded temp
    var tempRounded = Math.round(data.temp);

    // NUMBER METHOD: parseInt() — whole number
    var tempWhole = parseInt(data.temp);

    // Get today's date
    var today = new Date();
    var dateString = today.toLocaleDateString("en-IN", {
        weekday: "long", year: "numeric",
        month: "long", day: "numeric"
    });

    // STRING METHOD: includes() — detect hot weather
    var isHot = data.condition.includes("Hot") || data.condition.includes("Scorching");

    // Fill result page
    document.getElementById("weather-emoji-big").textContent = data.emoji;
    document.getElementById("city-display").textContent = cityUpper;
    document.getElementById("country-display").textContent = data.country;
    document.getElementById("date-display").textContent = dateString;
    document.getElementById("temp-display").textContent = tempFormatted + "°C";
    document.getElementById("condition-display").textContent = data.emoji + "  " + data.condition;
    document.getElementById("humidity").textContent = data.humidity;
    document.getElementById("wind").textContent = data.wind;
    document.getElementById("feels").textContent = data.feels;
    document.getElementById("sky").textContent = data.condition;
    document.getElementById("tip-box").textContent = isHot ? "⚠️ " + data.tip : data.tip;

    // Switch pages
    document.getElementById("home-page").classList.add("hidden");
    document.getElementById("result-page").classList.remove("hidden");
}


// ============================================
// CUSTOM ALERT
// ============================================
function showAlert() {
    document.getElementById("alert-overlay").classList.remove("hidden");
}

function closeAlert() {
    document.getElementById("alert-overlay").classList.add("hidden");
    document.getElementById("city-input").value = "";
    document.getElementById("city-input").focus();
}


// ============================================
// HELPERS
// ============================================
function quickSearch(cityName) {
    document.getElementById("city-input").value = cityName;
    getWeather();
}

function handleEnter(event) {
    if (event.key === "Enter") { getWeather(); }
}

function goBack() {
    document.getElementById("city-input").value = "";
    document.getElementById("error-msg").textContent = "";
    document.getElementById("result-page").classList.add("hidden");
    document.getElementById("home-page").classList.remove("hidden");
}

function refreshPage() {
    goBack();
    document.getElementById("city-input").focus();
}