/* DOM manipulation: getElementById, querySelector, createElement */
(function () {
    "use strict";
    const entities = [
        { name: "Crops", icon: "🌱", page: "crops.html", desc: "Season, soil and water needs", count: typeof cropProfiles !== "undefined" ? Object.keys(cropProfiles).length : 23, unit: "crops" },
        { name: "Fertilizer", icon: "🧪", page: "fertilizer.html", desc: "Nutrient guidance per crop", count: 15, unit: "guides" },
        { name: "Irrigation", icon: "💧", page: "irrigation.html", desc: "Watering schedules and tips", count: typeof cropProfiles !== "undefined" ? Object.keys(cropProfiles).length : 23, unit: "schedules" },
        { name: "Crop Calendar", icon: "📅", page: "calendar.html", desc: "Sowing and harvest windows", count: typeof cropProfiles !== "undefined" ? Object.keys(cropProfiles).length : 23, unit: "entries" },
        { name: "Weather", icon: "🌦️", page: "weather.html", desc: "Live conditions by location", count: 1, unit: "live service" },
        { name: "Market", icon: "📈", page: "market.html", desc: "Sample mandi price records", count: 1, unit: "price table" },
        { name: "Contact", icon: "📞", page: "contact.html", desc: "Send a query to the team", count: 1, unit: "form" }
    ];

    const list = document.getElementById("entityList");
    const search = document.getElementById("entitySearch");
    const countLabel = document.getElementById("entityCount");
    if (!list) return;

    function render(items) {
        list.innerHTML = "";
        items.forEach((e) => {
            const li = document.createElement("li");
            li.className = "entity-item";

            const icon = document.createElement("span");
            icon.className = "entity-icon";
            icon.textContent = e.icon;

            const body = document.createElement("div");
            const title = document.createElement("a");
            title.href = e.page;
            title.textContent = e.name;
            title.className = "entity-name";
            const desc = document.createElement("small");
            desc.className = "d-block text-muted";
            desc.textContent = e.desc;
            body.append(title, desc);

            const badge = document.createElement("span");
            badge.className = "badge bg-success ms-auto";
            badge.textContent = e.count + " " + e.unit;

            li.append(icon, body, badge);
            list.appendChild(li);
        });
        if (!items.length) {
            const li = document.createElement("li");
            li.className = "entity-item text-muted";
            li.textContent = "No entities match your search.";
            list.appendChild(li);
        }
        countLabel.textContent = "Showing " + items.length + " of " + entities.length + " entities";
    }

    search.addEventListener("input", () => {
        const q = search.value.trim().toLowerCase();
        render(entities.filter((e) => (e.name + " " + e.desc).toLowerCase().includes(q)));
    });

    document.getElementById("statModules").textContent = entities.length;
    document.getElementById("statCrops").textContent = typeof cropProfiles !== "undefined" ? Object.keys(cropProfiles).length : 23;
    render(entities);
    // querySelector example: highlight the first entity
    const first = document.querySelector("#entityList .entity-item");
    if (first) first.classList.add("featured");
})();
