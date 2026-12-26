
(function () {
    if (typeof cropProfiles === "undefined") return;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date().getMonth();
    const inRange = (text, m) => text.split("/").some((part) => {
        const [a, b = a] = part.split("–").map((x) => months.indexOf(x.trim()));
        if (a < 0 || b < 0) return false;
        return a <= b ? m >= a && m <= b : m >= a || m <= b;
    });
    const names = Object.keys(cropProfiles);
    const counts = months.map((_, m) => names.filter((n) => inRange(cropProfiles[n][3], m)).length);
    const max = Math.max(...counts, 1);
    const fullMonth = new Date(2000, now, 1).toLocaleString("en-IN", { month: "long" });
    document.getElementById("sowMonth").textContent = fullMonth;
    document.getElementById("cropCount").textContent = names.length;
    document.getElementById("sowChips").innerHTML = names.filter((n) => inRange(cropProfiles[n][3], now))
        .map((n) => `<a class="sow-chip" href="crops.html">${n}</a>`).join("") || "<span class=\"text-muted\">No crops are typically sown this month.</span>";
    document.getElementById("monthBars").innerHTML = counts
        .map((c, m) => `<div class="mbar${m === now ? " now" : ""}" style="height:${Math.round((c / max) * 100)}%" title="${months[m]}: ${c} crops"></div>`).join("");
    document.getElementById("monthLabels").innerHTML = months
        .map((m, i) => `<span class="${i === now ? "now" : ""}">${m[0]}</span>`).join("");
})();
