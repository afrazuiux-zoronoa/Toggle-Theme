let checkbox = document.querySelector("#themeToggle");

let systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(isDark) {
    if (isDark) {
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    } else {
        document.body.classList.add("light");
        document.body.classList.remove("dark");
    }
};

applyTheme(systemTheme.matches);
checkbox.checked = systemTheme.matches;

checkbox.addEventListener("change", function () {
    applyTheme(checkbox.checked);
});

systemTheme.addEventListener("change", function (e) {
    applyTheme(e.matches);
    checkbox.checked = e.matches;
});