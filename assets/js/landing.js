(function () {
  function getWorkouts() {
    try {
      return JSON.parse(localStorage.getItem("workouts")) || [];
    } catch {
      return [];
    }
  }

  function updateStats() {
    const workouts = getWorkouts();
    const totalEl = document.getElementById("statTotal");
    const volumeEl = document.getElementById("statVolume");

    if (!totalEl || !volumeEl) return;

    totalEl.textContent = workouts.length;

    const totalVolume = workouts.reduce(function (sum, w) {
      return sum + (w.volume || 0);
    }, 0);
    volumeEl.textContent = totalVolume.toLocaleString("ru-RU");
  }

  document.addEventListener("DOMContentLoaded", updateStats);
})();
