const filters = document.querySelector(".filters");
const routes = [...document.querySelectorAll(".route")];
const found = document.querySelector(".found");

const pluralizeRoutes = (count) => {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return "маршрутов";
  if (last === 1) return "маршрут";
  if (last >= 2 && last <= 4) return "маршрута";
  return "маршрутов";
};

const showSeason = (season) => {
  for (const route of routes) {
    const seasons = route.dataset.seasons.split(" ");
    route.hidden = season !== "all" && !seasons.includes(season);
  }

  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.season === season));
  }

  const visibleCount = routes.filter((route) => !route.hidden).length;
  found.textContent = `Показано: ${visibleCount} ${pluralizeRoutes(visibleCount)}`;
};

if (filters && found) {
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-season]");
    if (button) showSeason(button.dataset.season);
  });
  showSeason("all");
}
