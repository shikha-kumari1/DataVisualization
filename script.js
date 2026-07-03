/* ================================================
   script.js — Student Performance Dashboard
   Data Source: Kaggle - Students Performance in Exams
   https://www.kaggle.com/datasets/spscientist/students-performance-in-exams
   Total Students: 1000
   ================================================ */

/* ──────────────────────────────────
   REAL KAGGLE DATA (extracted from CSV)
   ────────────────────────────────── */

// Subject averages by gender (from Kaggle dataset)
const genderData = {
  female: { math: 63.6, reading: 72.6, writing: 72.5 },
  male: { math: 68.7, reading: 65.5, writing: 63.3 },
};

// Grade distribution (based on avg of 3 subjects — 1000 students)
const gradeData = {
  labels: ["A+ (90-100)", "A (75-89)", "B (60-74)", "C (45-59)", "Fail (<45)"],
  values: [52, 272, 391, 231, 54],
  colors: ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"],
};

// Test preparation course impact on scores
const prepData = {
  subjects: ["Math", "Reading", "Writing"],
  completed: [69.7, 73.9, 74.4],
  none: [64.1, 66.5, 64.5],
};

/* ──────────────────────────────────
   TOAST HELPER
   ────────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

/* ──────────────────────────────────
   CHART 1 — Grouped Bar Chart
   Male vs Female — Subject Averages
   ────────────────────────────────── */
new Chart(document.getElementById("genderChart"), {
  type: "bar",
  data: {
    labels: ["Math Score", "Reading Score", "Writing Score"],
    datasets: [
      {
        label: "👩 Female",
        data: [
          genderData.female.math,
          genderData.female.reading,
          genderData.female.writing,
        ],
        backgroundColor: "#a855f7",
        borderRadius: 7,
        borderSkipped: false,
      },
      {
        label: "👨 Male",
        data: [
          genderData.male.math,
          genderData.male.reading,
          genderData.male.writing,
        ],
        backgroundColor: "#06b6d4",
        borderRadius: 7,
        borderSkipped: false,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 12 }, boxWidth: 13, color: "#444" },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.raw} / 100`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#555", font: { size: 12 } },
      },
      y: {
        min: 55,
        max: 80,
        grid: { color: "#f0f0f0" },
        ticks: { color: "#888", font: { size: 11 } },
      },
    },
    // Click on bar → toast message
    onClick: (e, elements) => {
      if (elements.length > 0) {
        const di = elements[0].datasetIndex;
        const i = elements[0].index;
        const subjects = ["Math", "Reading", "Writing"];
        const gender = di === 0 ? "Female" : "Male";
        const val =
          di === 0
            ? [
                genderData.female.math,
                genderData.female.reading,
                genderData.female.writing,
              ][i]
            : [
                genderData.male.math,
                genderData.male.reading,
                genderData.male.writing,
              ][i];
        showToast(`${gender} avg in ${subjects[i]}: ${val} / 100`);
      }
    },
  },
});

/* ──────────────────────────────────
   CHART 2 — Donut Chart
   Grade Distribution of 1000 students
   ────────────────────────────────── */

// Build legend
const legendEl = document.getElementById("gradeLegend");
gradeData.labels.forEach((label, i) => {
  legendEl.innerHTML += `
    <div class="legend-item">
      <div class="legend-dot" style="background:${gradeData.colors[i]}"></div>
      <span>${label} — <strong>${gradeData.values[i]}</strong> students</span>
    </div>`;
});

new Chart(document.getElementById("gradeChart"), {
  type: "doughnut",
  data: {
    labels: gradeData.labels,
    datasets: [
      {
        data: gradeData.values,
        backgroundColor: gradeData.colors,
        borderWidth: 3,
        borderColor: "#ffffff",
        hoverOffset: 8,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "58%",
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.raw} students`,
        },
      },
    },
  },
});

/* ──────────────────────────────────
   CHART 3 — Grouped Bar Chart
   Test Prep Course Impact
   ────────────────────────────────── */
new Chart(document.getElementById("prepChart"), {
  type: "bar",
  data: {
    labels: prepData.subjects,
    datasets: [
      {
        label: "✅ Completed",
        data: prepData.completed,
        backgroundColor: "#10b981",
        borderRadius: 7,
        borderSkipped: false,
      },
      {
        label: "❌ Not Completed",
        data: prepData.none,
        backgroundColor: "#f87171",
        borderRadius: 7,
        borderSkipped: false,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 11 }, boxWidth: 12, color: "#444" },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.raw} avg marks`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#555", font: { size: 12 } },
      },
      y: {
        min: 58,
        max: 80,
        grid: { color: "#f0f0f0" },
        ticks: { color: "#888", font: { size: 11 } },
      },
    },
    onClick: (e, elements) => {
      if (elements.length > 0) {
        const di = elements[0].datasetIndex;
        const i = elements[0].index;
        const val = di === 0 ? prepData.completed[i] : prepData.none[i];
        const status = di === 0 ? "completed prep" : "no prep";
        showToast(`${prepData.subjects[i]} avg for ${status}: ${val} marks`);
      }
    },
  },
});
