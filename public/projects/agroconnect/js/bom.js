/* Browser Object Model (BOM) usage for AgroConnect.
   window, location, history, navigator, screen, setTimeout, alert/confirm, scrollTo, open/close */
(function () {
    "use strict";
    let popup = null;
    let redirectTimer = null;
    let countdownTimer = null;

    const $ = (id) => document.getElementById(id);
    const say = (text) => { const el = $("bomStatus"); if (el) el.textContent = text; };

    /* ---- Runs on every page ---- */

    // navigator.onLine + window online/offline events
    function showConnection() {
        const el = $("statStatus");
        if (el) el.textContent = navigator.onLine ? "Online" : "Offline";
    }
    window.addEventListener("online", showConnection);
    window.addEventListener("offline", showConnection);

    // window.innerWidth / innerHeight + resize event
    function showWindowSize() {
        const el = $("statWindow");
        if (el) el.textContent = window.innerWidth + " x " + window.innerHeight;
    }
    window.addEventListener("resize", showWindowSize);

    // window.scrollY + scrollTo: floating back-to-top button
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.textContent = "↑";
    topBtn.hidden = true;
    document.body.appendChild(topBtn);
    window.addEventListener("scroll", () => { topBtn.hidden = window.scrollY < 300; });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Remember last visited page with location.pathname (storage guarded)
    try { sessionStorage.setItem("agroLastPage", location.pathname.split("/").pop() || "index.html"); } catch (e) { }

    /* ---- Dashboard only ---- */
    function renderInfo() {
        const info = $("bomInfo");
        if (!info) return;
        const rows = [
            ["location.href", location.href.length > 48 ? "…" + location.pathname : location.href],
            ["location.protocol", location.protocol],
            ["history.length", history.length],
            ["screen size", screen.width + " x " + screen.height],
            ["window size", window.innerWidth + " x " + window.innerHeight],
            ["navigator.language", navigator.language],
            ["navigator.onLine", navigator.onLine]
        ];
        info.innerHTML = "";
        rows.forEach(([k, v]) => {
            const dt = document.createElement("dt"); dt.textContent = k;
            const dd = document.createElement("dd"); dd.textContent = v;
            info.append(dt, dd);
        });
    }

    function clearRedirect() {
        clearTimeout(redirectTimer);
        clearInterval(countdownTimer);
        redirectTimer = countdownTimer = null;
    }

    function initDashboardControls() {
        if (!$("bomInfo")) return;

        $("btnBack").addEventListener("click", () => {
            if (history.length > 1) { history.back(); } else { say("No previous page in history."); }
        });
        $("btnForward").addEventListener("click", () => { history.forward(); say("Moved forward if a next page exists."); });
        $("btnReload").addEventListener("click", () => {
            if (window.confirm("Reload the dashboard?")) location.reload();
        });

        $("btnPopup").addEventListener("click", () => {
            if (popup && !popup.closed) { popup.focus(); say("Popup already open."); return; }
            popup = window.open("market.html", "agroMarket", "width=900,height=650,left=100,top=80");
            say(popup ? "Market opened in a new window." : "Popup blocked by the browser.");
        });
        $("btnClosePopup").addEventListener("click", () => {
            if (popup && !popup.closed) { popup.close(); say("Popup closed."); } else { say("No popup is open."); }
        });

        $("btnRedirect").addEventListener("click", () => {
            clearRedirect();
            let left = 5;
            say("Redirecting to Home in " + left + "s…");
            countdownTimer = setInterval(() => { left--; if (left > 0) say("Redirecting to Home in " + left + "s…"); }, 1000);
            redirectTimer = setTimeout(() => { clearRedirect(); location.assign("index.html"); }, 5000);
        });
        $("btnCancelRedirect").addEventListener("click", () => {
            if (redirectTimer) { clearRedirect(); say("Redirect cancelled."); } else { say("No redirect is pending."); }
        });

        $("btnTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

        renderInfo();
        window.addEventListener("resize", renderInfo);
    }

    showConnection();
    showWindowSize();
    initDashboardControls();
})();
