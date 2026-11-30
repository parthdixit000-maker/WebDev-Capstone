document.addEventListener("DOMContentLoaded", function () {

    const babaThemeButton = document.getElementById("babaThemeSwitchBtn");

    if (!babaThemeButton) return;

    // Load saved theme
    const savedTheme = localStorage.getItem("babaWebsiteTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    // Update button text
    function updateThemeButton() {
        if (document.body.classList.contains("light-mode")) {
            babaThemeButton.innerHTML = "🌙 Dark Mode";
        } else {
            babaThemeButton.innerHTML = "☀️ Light Mode";
        }
    }

    updateThemeButton();

    // Theme button click
    babaThemeButton.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        document.body.classList.toggle("light-mode");

        const currentTheme =
            document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

        localStorage.setItem("babaWebsiteTheme", currentTheme);

        updateThemeButton();

    });

});