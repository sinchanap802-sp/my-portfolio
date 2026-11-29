// Select the dark mode button
const themeButton = document.getElementById("theme-toggle");

// Add click event
themeButton.addEventListener("click", function () {

    // Toggle dark mode
    document.body.classList.toggle("dark-mode");

    // Change button icon
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }

});