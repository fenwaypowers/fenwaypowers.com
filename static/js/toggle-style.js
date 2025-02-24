var toggleSwitch = document.getElementById("theme-toggle");
var root = document.documentElement;

// Check localStorage for saved theme
if (localStorage.getItem("theme") === "dark") {
    root.classList.add("dark-mode");
    toggleSwitch.checked = true;
}

toggleSwitch.addEventListener("change", function () {
    if (toggleSwitch.checked) {
        root.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        root.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});
