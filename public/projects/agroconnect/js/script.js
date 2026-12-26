const cropSearch = document.getElementById("cropSearch"); if (cropSearch) { cropSearch.addEventListener("input", function () { const searchValue = this.value.toLowerCase(); document.querySelectorAll(".crop-item").forEach(function (item) { const cropName = item.querySelector("h4").textContent.toLowerCase(); item.style.display = cropName.includes(searchValue) ? "" : "none" }) }) }

const cropSelect = document.getElementById("cropSelect"); const fertilizerResult = document.getElementById("fertilizerResult"); if (cropSelect && fertilizerResult) { cropSelect.addEventListener("change", function () { const crop = this.value; let result = ""; const data = { wheat: ["🌾 Wheat", "Nitrogen, Phosphorus and Potassium based fertilizers.", "Use soil-test-based recommendations."], rice: ["🌾 Rice", "Balanced NPK fertilizer program.", "Follow soil-test-based recommendations and suitable crop stages."], maize: ["🌽 Maize", "Nitrogen, phosphorus and potassium are commonly required.", "Split nitrogen applications may be useful depending on local recommendations."], sugarcane: ["🎋 Sugarcane", "Nitrogen, phosphorus and potassium based nutrition.", "Requirements depend on soil condition and crop stage."], potato: ["🥔 Potato", "Balanced NPK nutrition.", "Soil testing is recommended before deciding fertilizer quantity."], mustard: ["🌼 Mustard", "Nitrogen, phosphorus and potassium with attention to sulfur where needed.", "Use soil-test-based recommendations."] }; if (data[crop]) { result = `<div class="alert alert-success"><h5>${data[crop][0]}</h5><p><strong>Fertilizer:</strong> ${data[crop][1]}</p><p><strong>Tip:</strong> ${data[crop][2]}</p></div>` } else { result = `<div class="alert alert-info">Please select a crop.</div>` } fertilizerResult.innerHTML = result }) }

const marketSearch = document.getElementById("marketSearch"); if (marketSearch) { marketSearch.addEventListener("input", function () { const value = this.value.toLowerCase(); document.querySelectorAll("#marketTable tr").forEach(function (row) { row.style.display = row.cells[0].textContent.toLowerCase().includes(value) ? "" : "none" }) }) }

console.log("AgroConnect website loaded successfully!");

const weatherSearchForm = document.getElementById("weatherSearchForm");
if (weatherSearchForm) {
    const weatherLocation = document.getElementById("weatherLocation");
    const weatherMessage = document.getElementById("weatherMessage");
    const weatherCity = document.getElementById("weatherCity");
    const temperature = document.getElementById("temperature");
    const condition = document.getElementById("condition");
    const details = document.querySelectorAll(".weather-detail p");
    const weatherDescriptions = { 0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Foggy", 48: "Rime fog", 51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 80: "Rain showers", 81: "Rain showers", 82: "Heavy rain showers", 95: "Thunderstorm" };

    weatherSearchForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const location = weatherLocation.value.trim();
        if (!location) return;

        weatherMessage.innerHTML = '<div class="alert alert-info">Loading weather...</div>';
        const button = weatherSearchForm.querySelector("button");
        button.disabled = true;

        try {
            const placeResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&language=en&format=json`);
            if (!placeResponse.ok) throw new Error("Location search failed");
            const placeData = await placeResponse.json();
            const place = placeData.results && placeData.results[0];
            if (!place) throw new Error("Location not found");

            const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`);
            if (!weatherResponse.ok) throw new Error("Weather request failed");
            const current = (await weatherResponse.json()).current;

            weatherCity.textContent = `${place.name}${place.country ? `, ${place.country}` : ""}`;
            temperature.textContent = `${Math.round(current.temperature_2m)}°C`;
            condition.textContent = weatherDescriptions[current.weather_code] || "Current conditions";
            details[0].textContent = `${current.relative_humidity_2m}%`;
            details[1].textContent = `${Math.round(current.wind_speed_10m)} km/h`;
            details[2].textContent = `${Math.round(current.apparent_temperature)}°C`;
            weatherMessage.innerHTML = '<div class="alert alert-success">Weather updated successfully.</div>';
        } catch (error) {
            weatherMessage.innerHTML = '<div class="alert alert-danger">Unable to find weather for that location. Please check the name and try again.</div>';
        } finally {
            button.disabled = false;
        }
    });
}

// Fertilizer guidance for the additional vegetable crops.
if (cropSelect && fertilizerResult) {
    const vegetableFertilizerData = {
        tomato: ["Tomato", "Balanced NPK nutrition with calcium as needed.", "Apply nutrients in split doses and use soil-test-based recommendations."],
        onion: ["Onion", "Balanced NPK nutrition with sulfur where needed.", "Avoid excessive nitrogen near bulb maturity."],
        garlic: ["Garlic", "Balanced NPK nutrition with attention to sulfur.", "Use soil-test-based recommendations before application."],
        cauliflower: ["Cauliflower", "Balanced NPK nutrition with boron where deficient.", "Maintain consistent moisture for healthy curd development."],
        cabbage: ["Cabbage", "Balanced NPK nutrition.", "Split nitrogen applications according to local recommendations."],
        brinjal: ["Brinjal (Baingan)", "Balanced NPK nutrition with organic matter.", "Use soil-test-based recommendations and split nutrient applications."],
        okra: ["Okra (Bhindi)", "Balanced NPK nutrition with organic matter.", "Apply nitrogen in splits according to local recommendations."],
        carrot: ["Carrot", "Phosphorus and potassium with moderate nitrogen.", "Avoid excess nitrogen to support good root quality."],
        radish: ["Radish", "Balanced NPK nutrition with moderate nitrogen.", "Use well-rotted organic matter and avoid fresh manure."]
    };

    cropSelect.addEventListener("change", function () {
        const recommendation = vegetableFertilizerData[this.value];
        if (recommendation) {
            fertilizerResult.innerHTML = `<div class="alert alert-success"><h5>${recommendation[0]}</h5><p><strong>Fertilizer:</strong> ${recommendation[1]}</p><p><strong>Tip:</strong> ${recommendation[2]}</p></div>`;
        }
    });
}

const cropProfiles = {
    "Wheat": ["Rabi", "Loamy", "Medium", "Oct–Dec", "Mar–Apr", "120–150 days", "4–6 irrigations", "Irrigate at crown-root initiation, flowering, and grain filling; avoid waterlogging."],
    "Rice": ["Kharif", "Clayey", "High", "Jun–Jul", "Oct–Nov", "120–150 days", "Frequent shallow irrigation", "Keep soil moist; use alternate wetting and drying where suitable."],
    "Maize": ["Kharif", "Well-drained", "Medium", "Jun–Jul", "Sep–Oct", "90–120 days", "4–6 irrigations", "Water at knee-high, tasseling, silking, and grain-fill stages."],
    "Sugarcane": ["Long Duration", "Loamy", "High", "Feb–Mar", "Dec–Mar", "10–14 months", "7–10 day interval", "Provide regular irrigation and mulch to conserve moisture."],
    "Potato": ["Rabi", "Sandy Loam", "Medium", "Oct–Nov", "Jan–Mar", "90–120 days", "7–10 day interval", "Keep soil evenly moist, especially during tuber formation."],
    "Mustard": ["Rabi", "Loamy", "Low", "Oct–Nov", "Feb–Mar", "110–140 days", "2–3 irrigations", "Irrigate at flowering and pod formation when soil is dry."],
    "Tomato": ["Rabi / Summer", "Well-drained Loamy", "Medium", "Sep–Nov", "Jan–Mar", "90–120 days", "5–7 day interval", "Use drip or root-zone watering; avoid wet foliage."],
    "Onion": ["Rabi", "Sandy Loam", "Medium", "Oct–Nov", "Mar–Apr", "120–150 days", "7–10 day interval", "Reduce irrigation before harvest to allow bulbs to mature."],
    "Garlic": ["Rabi", "Sandy Loam", "Low to Medium", "Oct–Nov", "Mar–Apr", "120–150 days", "10–12 day interval", "Keep moisture uniform during bulb development."],
    "Cauliflower": ["Rabi", "Fertile Loamy", "Medium", "Sep–Nov", "Dec–Mar", "90–120 days", "7–10 day interval", "Light, frequent irrigation prevents moisture stress."],
    "Cabbage": ["Rabi", "Fertile Loamy", "Medium", "Sep–Nov", "Dec–Mar", "90–120 days", "7–10 day interval", "Irrigate consistently to support firm head formation."],
    "Brinjal (Baingan)": ["Kharif / Rabi", "Well-drained Loamy", "Medium", "Jun–Jul / Sep–Oct", "Oct–Dec / Jan–Mar", "120–150 days", "5–7 day interval", "Water at the root zone and avoid standing water."],
    "Okra (Bhindi)": ["Kharif / Summer", "Well-drained Loamy", "Medium", "Feb–Mar / Jun–Jul", "May–Jun / Sep–Oct", "50–70 days", "5–7 day interval", "Irrigate lightly and regularly during flowering and pod picking."],
    "Carrot": ["Rabi", "Deep Sandy Loam", "Medium", "Oct–Nov", "Jan–Feb", "90–110 days", "7–10 day interval", "Maintain even soil moisture for straight, tender roots."],
    "Radish": ["Rabi", "Loose Sandy Loam", "Medium", "Sep–Nov", "Nov–Jan", "25–60 days", "5–7 day interval", "Use light irrigation; do not allow roots to dry out."],
    "Chickpea": ["Rabi", "Well-drained Loamy", "Low", "Oct–Nov", "Feb–Mar", "110–130 days", "1–2 irrigations", "Avoid excess watering; irrigate at branching or pod formation if needed."],
    "Groundnut": ["Kharif", "Sandy Loam", "Medium", "Jun–Jul", "Oct–Nov", "110–130 days", "7–10 day interval", "Irrigate at flowering, pegging, and pod development stages."],
    "Soybean": ["Kharif", "Well-drained Loamy", "Medium", "Jun–Jul", "Sep–Oct", "90–110 days", "2–3 irrigations", "Avoid waterlogging and irrigate at flowering if rainfall is low."],
    "Cotton": ["Kharif", "Black / Loamy", "Medium", "Apr–Jun", "Oct–Jan", "150–180 days", "10–15 day interval", "Irrigate at square, flowering, and boll-development stages."],
    "Bajra": ["Kharif", "Sandy Loam", "Low", "Jun–Jul", "Sep–Oct", "75–90 days", "1–2 irrigations", "Irrigate at flowering only when rainfall is insufficient."],
    "Jowar": ["Kharif", "Loamy", "Low to Medium", "Jun–Jul", "Sep–Oct", "100–120 days", "2–3 irrigations", "Prioritize irrigation at booting and flowering stages."],
    "Peas": ["Rabi", "Well-drained Loamy", "Medium", "Oct–Nov", "Jan–Feb", "90–110 days", "7–10 day interval", "Avoid over-irrigation; ensure moisture during flowering and pod fill."],
    "Coriander": ["Rabi", "Loamy", "Low to Medium", "Oct–Nov", "Jan–Feb", "90–110 days", "7–10 day interval", "Use light irrigation and avoid standing water."]
};

const extraCropIcons = { Chickpea: "🌿", Groundnut: "🥜", Soybean: "🌱", Cotton: "☁️", Bajra: "🌾", Jowar: "🌾", Peas: "🫛", Coriander: "🌿" };
const cropContainer = document.getElementById("cropContainer");
if (cropContainer) {
    Object.keys(extraCropIcons).forEach((name) => {
        if ([...cropContainer.querySelectorAll("h4")].some((heading) => heading.textContent === name)) return;
        const data = cropProfiles[name];
        cropContainer.insertAdjacentHTML("beforeend", `<div class="col-md-6 col-lg-3 crop-item"><div class="crop-card"><div class="crop-icon">${extraCropIcons[name]}</div><h4>${name}</h4><p><strong>Season:</strong> ${data[0]}</p><p><strong>Water:</strong> ${data[2]}</p><p><strong>Soil:</strong> ${data[1]}</p><span class="badge bg-success">Crop</span></div></div>`);
    });
    cropContainer.querySelectorAll(".crop-card").forEach((card) => {
        const data = cropProfiles[card.querySelector("h4").textContent];
        if (data && !card.querySelector(".crop-timeline")) card.insertAdjacentHTML("beforeend", `<div class="crop-timeline mt-2"><p><strong>Sowing:</strong> ${data[3]}</p><p><strong>Harvest:</strong> ${data[4]}</p></div>`);
    });
}

const irrigationCrop = document.getElementById("irrigationCrop");
if (irrigationCrop) {
    Object.keys(cropProfiles).forEach((name) => irrigationCrop.insertAdjacentHTML("beforeend", `<option value="${name}">${name}</option>`));
    irrigationCrop.addEventListener("change", function () {
        const data = cropProfiles[this.value], result = document.getElementById("irrigationResult");
        result.innerHTML = data ? `<div class="alert alert-success"><h5>${this.value}</h5><p><strong>Water requirement:</strong> ${data[2]}</p><p><strong>Irrigation schedule:</strong> ${data[6]}</p><p><strong>Tip:</strong> ${data[7]}</p></div>` : '<div class="alert alert-info">Select a crop to view its irrigation guide.</div>';
    });
}

const calendarTable = document.getElementById("calendarTable");
if (calendarTable) Object.entries(cropProfiles).forEach(([name, data]) => calendarTable.insertAdjacentHTML("beforeend", `<tr><td>${name}</td><td>${data[3]}</td><td>${data[5]}</td><td>${data[4]}</td></tr>`));

const toggle = document.getElementById("darkModeToggle");
if (toggle) {
    const setMode = (dark) => { document.body.classList.toggle("dark-mode", dark); document.body.setAttribute("data-bs-theme", dark ? "dark" : "light"); toggle.textContent = dark ? "☀ Light" : "🌙 Dark"; try { localStorage.setItem("agroConnectDarkMode", dark ? "dark" : "light"); } catch (e) { } };
    let saved = null; try { saved = localStorage.getItem("agroConnectDarkMode"); } catch (e) { }
    setMode(saved === "dark");
    toggle.addEventListener("click", () => setMode(!document.body.classList.contains("dark-mode")));
}

// Crop filter: search box + season chips work together.
if (cropSearch) {
    let season = "";
    const applyFilter = () => {
        const q = cropSearch.value.toLowerCase();
        document.querySelectorAll(".crop-item").forEach((item) => {
            const name = item.querySelector("h4").textContent.toLowerCase();
            item.style.display = name.includes(q) && (!season || item.querySelector("p").textContent.includes(season)) ? "" : "none";
        });
    };
    cropSearch.addEventListener("input", applyFilter);
    document.querySelectorAll("[data-season]").forEach((chip) => chip.addEventListener("click", () => {
        season = chip.dataset.season;
        document.querySelectorAll("[data-season]").forEach((c) => c.classList.toggle("active", c === chip));
        applyFilter();
    }));
}

