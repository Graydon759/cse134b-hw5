// Simple CRUD for localStorage projects used by Load Local

// fallback if nothing in localStorage yet
const DEFAULT_PROJECTS = [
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

function loadProjects() {
  const raw = localStorage.getItem(PROJECTS_LOCAL_KEY);
  if (!raw) {
    // seed with defaults if nothing stored yet
    localStorage.setItem(
      PROJECTS_LOCAL_KEY,
      JSON.stringify(DEFAULT_PROJECTS)
    );
    return [...DEFAULT_PROJECTS];
  }

  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error parsing local projects:", e);
    return [];
  }
}

function saveProjects(projects) {
  localStorage.setItem(PROJECTS_LOCAL_KEY, JSON.stringify(projects));
}

function renderProjectList(projects) {
  const list = document.getElementById("project-list");
  const updateSelect = document.getElementById("update-index");
  const deleteSelect = document.getElementById("delete-index");

  if (!list || !updateSelect || !deleteSelect) return;

  list.innerHTML = "";
  updateSelect.innerHTML = "";
  deleteSelect.innerHTML = "";

  projects.forEach((p, idx) => {
    // list item
    const li = document.createElement("li");
    li.textContent = `${idx}: ${p.title}`;
    list.appendChild(li);

    // update option
    const optU = document.createElement("option");
    optU.value = idx;
    optU.textContent = `${idx}: ${p.title}`;
    updateSelect.appendChild(optU);

    // delete option
    const optD = document.createElement("option");
    optD.value = idx;
    optD.textContent = `${idx}: ${p.title}`;
    deleteSelect.appendChild(optD);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const createForm = document.getElementById("create-form");
  const updateForm = document.getElementById("update-form");
  const deleteForm = document.getElementById("delete-form");

  // make sure we are on manage-projects.html
  if (!createForm || !updateForm || !deleteForm) return;

  let projects = loadProjects();
  renderProjectList(projects);

  // CREATE
  createForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const formData = new FormData(createForm);

    const newProject = {
      title: formData.get("title") || "Untitled",
      description: formData.get("description") || "",
      imageSrc: formData.get("imageSrc") || "images/placeholder.png",
      imageAlt: `Screenshot of ${formData.get("title") || "project"}`,
      href: formData.get("href") || "#",
      date: formData.get("date") || "",
      tags: formData.get("tags") || "",
    };

    projects.push(newProject);
    saveProjects(projects);
    renderProjectList(projects);
    createForm.reset();
    alert("Project created in localStorage.");
    console.log("Projects loaded from localStorage:", projects);
  });


  // UPDATE
  updateForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const formData = new FormData(updateForm);
    const index = parseInt(formData.get("index"), 10);

    if (isNaN(index) || index < 0 || index >= projects.length) {
      alert("Invalid project selection.");
      return;
    }

    const project = projects[index];

    // Only overwrite fields that are non-empty
    const title = formData.get("title");
    const desc = formData.get("description");
    const img = formData.get("imageSrc");
    const href = formData.get("href");
    const date = formData.get("date");
    const tags = formData.get("tags");

    if (title) project.title = title;
    if (desc) project.description = desc;
    if (img) project.imageSrc = img;
    if (href) project.href = href;
    if (date) project.date = date;
    if (tags) project.tags = tags;

    // keep imageAlt in sync if title changed
    project.imageAlt = `Screenshot of ${project.title}`;

    saveProjects(projects);
    renderProjectList(projects);
    updateForm.reset();
    alert("Project updated in localStorage.");
  });

  // DELETE
  deleteForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const formData = new FormData(deleteForm);
    const index = parseInt(formData.get("index"), 10);

    if (isNaN(index) || index < 0 || index >= projects.length) {
      alert("Invalid project selection.");
      return;
    }

    projects.splice(index, 1);
    saveProjects(projects);
    renderProjectList(projects);
    alert("Project deleted from localStorage.");
  });
});
