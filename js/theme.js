function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") || "light";
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
}

function applySavedOrSystemTheme() {
    var saved = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
}

function updateToggleButton(theme) {
    var toggle = document.getElementById("theme-toggle");
    var icon = document.getElementById("theme-toggle-icon");

    if (!toggle || !icon) {
        return;
    }

    var isDark = theme === "dark";
    icon.classList.toggle("fa-sun", isDark);
    icon.classList.toggle("fa-moon", !isDark);
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

function setupToggleButton() {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) {
        return;
    }

    updateToggleButton(getCurrentTheme());

    toggle.addEventListener("click", function () {
        var nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem("theme", nextTheme);
        updateToggleButton(nextTheme);
    });
}

applySavedOrSystemTheme();

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupToggleButton);
} else {
    setupToggleButton();
}
