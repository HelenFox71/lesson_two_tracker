(function () {
  const STORAGE_KEY = "theme";

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = isDark ? "☀️" : "🌙";
    }
  }

  window.toggleTheme = function () {
    const isDark = !document.body.classList.contains("dark-theme");
    applyTheme(isDark);
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  };

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "dark") {
    applyTheme(true);
  }
})();
