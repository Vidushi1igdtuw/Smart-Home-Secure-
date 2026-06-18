// Run after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // Months for one year
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  // Example counts per month (replace with real data later)
  const outsideMotion = [12, 18, 15, 22, 19, 25, 28, 24, 20, 17, 14, 16];
  const insideMotion  = [8, 10, 9, 11, 13, 15, 16, 14, 12, 10, 9, 8];
  const loudSound     = [3, 4, 5, 3, 4, 6, 5, 4, 3, 3, 2, 3];

  // Total events per month
  const totalEvents = months.map((_, i) =>
    outsideMotion[i] + insideMotion[i] + loudSound[i]
  );

  // Get canvas elements safely
  const lineCanvas = document.getElementById("lineChart");
  const barCanvas  = document.getElementById("barChart");
  if (!lineCanvas || !barCanvas) return;  // if IDs wrong, stop

  const lineCtx = lineCanvas.getContext("2d");
  const barCtx  = barCanvas.getContext("2d");

  // Line chart: three series
  new Chart(lineCtx, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Outside Motion",
          data: outsideMotion,
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56,189,248,0.15)",
          tension: 0.3
        },
        {
          label: "Inside Motion",
          data: insideMotion,
          borderColor: "#a855f7",
          backgroundColor: "rgba(168,85,247,0.15)",
          tension: 0.3
        },
        {
          label: "Loud Sound",
          data: loudSound,
          borderColor: "#f97316",
          backgroundColor: "rgba(249,115,22,0.15)",
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: "#e5f2ff" }
        }
      },
      scales: {
        x: {
          ticks: { color: "#9ca3af" },
          grid: { color: "rgba(148,163,184,0.2)" }
        },
        y: {
          ticks: { color: "#9ca3af" },
          grid: { color: "rgba(148,163,184,0.2)" },
          beginAtZero: true
        }
      }
    }
  });

  // Bar chart: total events
  new Chart(barCtx, {
    type: "bar",
    data: {
      labels: months,
      datasets: [
        {
          label: "Total Events",
          data: totalEvents,
          backgroundColor: "rgba(56,189,248,0.7)"
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: "#e5f2ff" }
        }
      },
      scales: {
        x: {
          ticks: { color: "#9ca3af" },
          grid: { display: false }
        },
        y: {
          ticks: { color: "#9ca3af" },
          grid: { color: "rgba(148,163,184,0.2)" },
          beginAtZero: true
        }
      }
    }
  });
});

