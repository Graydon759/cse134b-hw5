// site.js

// Toggles the theme
(function () {
  const KEY = "site-theme";

  const savedValue = localStorage.getItem(KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const startingTheme =
    savedValue === "light" || savedValue === "dark"
      ? savedValue
      : prefersDark
      ? "dark"
      : "light";

  document.documentElement.dataset.theme = startingTheme;

  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.hidden = false;

  function updateLabel(theme) {
    const dark = theme === "dark";
    btn.textContent = dark ? "Switch to Light Theme" : "Switch to Dark Theme";
    btn.setAttribute("aria-pressed", String(dark));
  }

  updateLabel(startingTheme);

  btn.addEventListener("click", () => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;
    localStorage.setItem(KEY, next);
    updateLabel(next);
  });
})();

// Page transition
if ("startViewTransition" in document) {
  document.addEventListener("click", (evt) => {
    const link = evt.target.closest("a");
    if (!link) return;

    // ignore middle-click and other keys
    if (
      evt.button !== 0 ||
      evt.metaKey ||
      evt.ctrlKey ||
      evt.shiftKey ||
      evt.altKey
    ) {
      return;
    }

    const url = new URL(link.href, window.location.origin);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname) return;
    if (link.hasAttribute("data-no-transition")) return;

    evt.preventDefault();

    document.startViewTransition(() => {
      window.location.href = link.href;
    });
  });
}


//hw 5 loading data
const PROJECTS_LOCAL_KEY = "cse134b-projects-local";
const REMOTE_PROJECTS_URL =
  "https://my-json-server.typicode.com/Graydon759/cse134b-hw5-json/projects";

const LOCAL_PROJECTS = [
  {
    title: "Local: Pickleball Match Tracker",
    description:
      "A conceptual local project for logging pickleball matches, scores, and basic stats.",
    imageSrc: "images/placeholder.png",
    imageAlt: "Placeholder for local pickleball project",
    href: "https://github.com/Graydon759",
    date: "Local",
    tags: "Concept · JavaScript · Sports",
  },
  {
    title: "Local: Workout Log Dashboard",
    description:
      "A local example of a fitness dashboard to visualize workout trends over time.",
    imageSrc: "images/placeholder.png",
    imageAlt: "Placeholder for local workout dashboard",
    href: "https://github.com/Graydon759",
    date: "Local",
    tags: "Fitness · Visualization",
  },
];

// looked this up and some APIs wrap the array differently, so this code shoud unwrap it
function unwrapProjects(json) {
  if (Array.isArray(json)) return json;
  if (Array.isArray(json.record)) return json.record; // JSONBin style
  if (Array.isArray(json.projects)) return json.projects; // My JSON Server
  return [];
}

function renderProjectCards(container, projects) {
  container.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("project-card");

    if (project.title) card.setAttribute("title", project.title);
    if (project.description)
      card.setAttribute("description", project.description);
    if (project.imageSrc) card.setAttribute("image-src", project.imageSrc);
    if (project.imageAlt) card.setAttribute("image-alt", project.imageAlt);
    if (project.href) card.setAttribute("href", project.href);
    if (project.date) card.setAttribute("date", project.date);

    const tags = project.tags || project.meta;
    if (tags) card.setAttribute("tags", tags);

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#project-card-grid");
  const loadLocalBtn = document.querySelector("#load-local");
  const loadRemoteBtn = document.querySelector("#load-remote");

  // only run this part on projects.html
  if (!grid || !loadLocalBtn || !loadRemoteBtn) return;

  // first visit: stash the local data in localStorage
  if (!localStorage.getItem(PROJECTS_LOCAL_KEY)) {
    localStorage.setItem(PROJECTS_LOCAL_KEY, JSON.stringify(LOCAL_PROJECTS));
  }

  loadLocalBtn.addEventListener("click", () => {
    try {
      const raw = localStorage.getItem(PROJECTS_LOCAL_KEY);
      if (!raw) {
        alert("No local project data found.");
        return;
      }
      const projects = JSON.parse(raw);
      renderProjectCards(grid, projects);
    } catch (err) {
      console.error("Error loading local projects:", err);
      alert("Failed to load local projects.");
    }
  });

  loadRemoteBtn.addEventListener("click", async () => {
    try {
      const res = await fetch(REMOTE_PROJECTS_URL);
      if (!res.ok) {
        throw new Error("HTTP error " + res.status);
      }
      const json = await res.json();
      const projects = unwrapProjects(json);
      renderProjectCards(grid, projects);
    } catch (err) {
      console.error("Error loading remote projects:", err);
      alert("Failed to load remote projects.");
    }
  });
});
