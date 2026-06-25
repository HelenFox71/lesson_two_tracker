(function () {
  const STORAGE_KEY = "workouts";
  let workouts = loadWorkouts();

  const fields = {
    date: document.getElementById("date"),
    workoutType: document.getElementById("workoutType"),
    exercise: document.getElementById("exercise"),
    sets: document.getElementById("sets"),
    reps: document.getElementById("reps"),
    weight: document.getElementById("weight"),
    feeling: document.getElementById("feeling"),
    notes: document.getElementById("notes"),
  };

  const historyTable = document.getElementById("historyTable");
  const emptyState = document.getElementById("emptyState");
  const formError = document.getElementById("formError");
  const formSuccess = document.getElementById("formSuccess");

  function loadWorkouts() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      return data.map(function (w, index) {
        if (!w.id) w.id = Date.now() + index;
        return w;
      });
    } catch {
      return [];
    }
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
  }

  function showMessage(el, text) {
    formError.classList.remove("visible");
    formSuccess.classList.remove("visible");
    if (el && text) {
      el.textContent = text;
      el.classList.add("visible");
      setTimeout(function () {
        el.classList.remove("visible");
      }, 3000);
    }
  }

  function validate() {
    if (!fields.exercise.value.trim()) {
      showMessage(formError, "Укажите название упражнения.");
      fields.exercise.focus();
      return false;
    }
    if (!fields.date.value) {
      showMessage(formError, "Выберите дату тренировки.");
      fields.date.focus();
      return false;
    }
    return true;
  }

  function clearForm() {
    fields.exercise.value = "";
    fields.sets.value = "";
    fields.reps.value = "";
    fields.weight.value = "";
    fields.feeling.value = "";
    fields.notes.value = "";
    fields.date.value = new Date().toISOString().split("T")[0];
    fields.workoutType.selectedIndex = 0;
  }

  function updateStats() {
    const totalEl = document.getElementById("trackerStatTotal");
    const volumeEl = document.getElementById("trackerStatVolume");
    const lastEl = document.getElementById("trackerStatLast");

    const totalVolume = workouts.reduce(function (sum, w) {
      return sum + (w.volume || 0);
    }, 0);

    if (totalEl) totalEl.textContent = workouts.length;
    if (volumeEl) volumeEl.textContent = totalVolume.toLocaleString("ru-RU");

    if (lastEl) {
      if (workouts.length === 0) {
        lastEl.textContent = "—";
      } else {
        const sorted = workouts.slice().sort(function (a, b) {
          return b.date.localeCompare(a.date);
        });
        lastEl.textContent = formatDate(sorted[0].date);
      }
    }
  }

  function formatDate(isoDate) {
    const parts = isoDate.split("-");
    return parts[2] + "." + parts[1] + "." + parts[0];
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  window.saveWorkout = function () {
    if (!validate()) return;

    const w = {
      id: Date.now(),
      date: fields.date.value,
      type: fields.workoutType.value,
      exercise: fields.exercise.value.trim(),
      sets: +fields.sets.value || 0,
      reps: +fields.reps.value || 0,
      weight: +fields.weight.value || 0,
      feeling: +fields.feeling.value || null,
      notes: fields.notes.value.trim(),
    };
    w.volume = w.sets * w.reps * w.weight;

    workouts.push(w);
    saveToStorage();
    render();
    clearForm();
    showMessage(formSuccess, "Тренировка сохранена!");
  };

  window.clearFormFields = function () {
    clearForm();
    formError.classList.remove("visible");
    formSuccess.classList.remove("visible");
  };

  window.deleteWorkout = function (id) {
    if (!confirm("Удалить эту запись?")) return;
    workouts = workouts.filter(function (w) {
      return w.id !== id;
    });
    saveToStorage();
    render();
  };

  window.clearAllWorkouts = function () {
    if (!workouts.length) return;
    if (!confirm("Удалить всю историю тренировок? Это действие нельзя отменить.")) return;
    workouts = [];
    saveToStorage();
    render();
  };

  function render() {
    historyTable.innerHTML = "";
    const hasData = workouts.length > 0;

    emptyState.style.display = hasData ? "none" : "block";
    document.querySelector(".table-wrapper").style.display = hasData ? "block" : "none";

    workouts.slice().reverse().forEach(function (w) {
      const row = document.createElement("tr");
      row.innerHTML =
        "<td>" + formatDate(w.date) + "</td>" +
        "<td>" + escapeHtml(w.type) + "</td>" +
        "<td>" + escapeHtml(w.exercise) + "</td>" +
        "<td>" + w.sets + "</td>" +
        "<td>" + w.reps + "</td>" +
        "<td>" + w.weight + "</td>" +
        "<td>" + w.volume.toLocaleString("ru-RU") + "</td>" +
        "<td><button class=\"btn-delete\" onclick=\"deleteWorkout(" + w.id + ")\">✕</button></td>";
      historyTable.appendChild(row);
    });

    updateStats();
  }

  fields.date.value = new Date().toISOString().split("T")[0];
  render();
})();
