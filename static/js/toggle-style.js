const toggleButton = document.getElementById("theme-toggle");
const root = document.documentElement;

// Check if the user has a saved preference
if (localStorage.getItem("theme") === "dark") {
    root.classList.add("dark-mode");
}

// Toggle function
toggleButton.addEventListener("click", () => {
    if (root.classList.contains("dark-mode")) {
        root.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    } else {
        root.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    }
});
