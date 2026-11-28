const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-theme");
    themeToggle.textContent = isDark ? "Day Mode" : "Night Mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
});
