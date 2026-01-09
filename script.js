const toggleBtn = document.getElementById("themeToggle");

// Opgeslagen voorkeur
const savedTheme = localStorage.getItem("theme");

// Systeeminstelling
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Startthema bepalen
if (savedTheme === "dark" || (!savedTheme && systemDark)) {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

// Klikactie
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");
  toggleBtn.textContent = isDark ? "☀️" : "🌙";

  console.log("Dark mode:", isDark ? "aan" : "uit");
});

