const toggleSwitch = document.getElementById("theme-toggle");
const root = document.documentElement;

// Check localStorage for saved theme
if (localStorage.getItem("theme") === "dark") {
    root.classList.add("dark-mode");
    toggleSwitch.checked = true; // Ensure switch is in correct position
}

// Toggle function
toggleSwitch.addEventListener("change", () => {
    if (toggleSwitch.checked) {
        root.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        root.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});
