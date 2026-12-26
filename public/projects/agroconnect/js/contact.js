/* Contact form: validation with dynamic error messages */
(function () {
    "use strict";
    const form = document.getElementById("contactForm");
    if (!form) return;

    const moduleSel = document.getElementById("contactModule");
    const cropSel = document.getElementById("contactCrop");
    const msgBox = document.getElementById("message");
    const counter = document.getElementById("msgCount");
    const result = document.getElementById("formMessage");

    // Link the form to the project's applications (modules and crops)
    ["Crops", "Fertilizer", "Irrigation", "Crop Calendar", "Weather", "Market Prices", "Other"]
        .forEach((m) => moduleSel.add(new Option(m, m)));
    const crops = typeof cropProfiles !== "undefined" ? Object.keys(cropProfiles) : ["Wheat", "Rice", "Maize"];
    crops.forEach((c) => cropSel.add(new Option(c, c)));
    cropSel.add(new Option("Not applicable", "NA"));

    const rules = {
        name: (v) => !v ? "Full name is required."
            : v.length < 3 ? "Name must be at least 3 characters."
            : !/^[A-Za-z][A-Za-z .'-]*$/.test(v) ? "Name can contain only letters, spaces, dots and hyphens." : "",
        email: (v) => !v ? "Email is required."
            : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Enter a valid email, e.g. farmer@example.com." : "",
        phone: (v) => !v ? "Phone number is required."
            : !/^\d+$/.test(v) ? "Phone number must contain digits only."
            : v.length !== 10 ? "Phone number must be exactly 10 digits (" + v.length + " entered)."
            : !/^[6-9]/.test(v) ? "Mobile number must start with 6, 7, 8 or 9." : "",
        module: (v) => v ? "" : "Please choose the related application.",
        crop: (v) => v ? "" : "Please select a crop (or Not applicable).",
        message: (v) => !v ? "Message is required."
            : v.length < 10 ? "Message is too short (" + v.length + "/10 characters minimum)." : "",
        consent: (_v, el) => el.checked ? "" : "You must agree to be contacted."
    };

    function showError(el, text) {
        let err = el.parentElement.querySelector(".invalid-feedback.dyn");
        if (text) {
            if (!err) {
                err = document.createElement("div");
                err.className = "invalid-feedback dyn";
                err.id = el.id + "Error";
                el.after(err);
                // keep message above the character counter / after checkbox label
                if (el.type === "checkbox") el.parentElement.appendChild(err);
            }
            err.textContent = text;
            err.style.display = "block";
            el.classList.add("is-invalid");
            el.classList.remove("is-valid");
            el.setAttribute("aria-invalid", "true");
            el.setAttribute("aria-describedby", err.id);
        } else {
            if (err) err.remove();
            el.classList.remove("is-invalid");
            el.classList.add("is-valid");
            el.removeAttribute("aria-invalid");
        }
    }

    function validateField(el) {
        const value = el.type === "checkbox" ? el.checked : el.value.trim();
        const text = rules[el.name](value, el);
        showError(el, text);
        return !text;
    }

    const fields = Array.from(form.querySelectorAll("[name]"));
    fields.forEach((el) => {
        el.addEventListener(el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "blur", () => validateField(el));
        el.addEventListener("input", () => { if (el.classList.contains("is-invalid")) validateField(el); });
    });
    msgBox.addEventListener("input", () => { counter.textContent = msgBox.value.length; });
    // Block non-digits while typing the phone number
    document.getElementById("phone").addEventListener("input", function () { this.value = this.value.replace(/\D/g, ""); });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        result.innerHTML = "";
        const invalid = fields.filter((el) => !validateField(el));
        if (invalid.length) {
            result.innerHTML = '<div class="alert alert-danger">Please fix ' + invalid.length + " highlighted field" + (invalid.length > 1 ? "s" : "") + " and submit again.</div>";
            invalid[0].focus();
            return;
        }
        const name = document.getElementById("name").value.trim();
        const alertBox = document.createElement("div");
        alertBox.className = "alert alert-success";
        alertBox.textContent = "✅ Thank you, " + name + "! Your " + moduleSel.value + " query has been submitted successfully.";
        result.appendChild(alertBox);
        form.reset();
        counter.textContent = "0";
        fields.forEach((el) => el.classList.remove("is-valid", "is-invalid"));
    });
})();
