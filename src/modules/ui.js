import { state } from "./state.js";
import { createProject } from "./project.js";

function getSelectedProject() {
  return state.projects.find(
    (project) => project.id === state.selectedProjectId,
  );
}

function formatDueDate(dueDate) {
  if (!dueDate) return "No date";

  const parsedDate = new Date(`${dueDate}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return dueDate;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function renderApp() {
  const app = document.querySelector("#app");
  const selectedProject = getSelectedProject();
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const weekday = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });
  const scheduleMonth = new Date().toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const scheduleDay = new Date().getDate();

  app.innerHTML = `
    <div class="app-shell">
      <aside class="left-rail">
        <div class="brand-block">
          <p class="brand-kicker">Workspace</p>
          <h1 class="brand-name">Pastel Atelier</h1>
          <p class="brand-meta">PERSONAL EDITION</p>
        </div>

        <button class="new-project-button">+ New Task</button>

        <form class="new-project-form hidden">
          <input
            type="text"
            name="projectName"
            class="new-project-input"
            placeholder="Project name"
            required
          />
          <div class="form-actions">
            <button type="submit">Add</button>
            <button type="button" class="cancel-project-button">Cancel</button>
          </div>
        </form>

        <nav class="sidebar-nav">
          <button class="nav-item active" type="button"><span class="nav-glyph nav-glyph--today"></span><span>Today</span></button>
          <button class="nav-item" type="button"><span class="nav-glyph nav-glyph--upcoming"></span><span>Upcoming</span></button>
          <button class="nav-item" type="button"><span class="nav-glyph nav-glyph--sticky"></span><span>Sticky Notes</span></button>
          <button class="nav-item" type="button"><span class="nav-glyph nav-glyph--archives"></span><span>Archives</span></button>
          <button class="nav-item" type="button"><span class="nav-glyph nav-glyph--team"></span><span>Team</span></button>
        </nav>

        <div class="project-section">
          <h2 class="panel-heading">Projects</h2>
          <div class="project-list"></div>
        </div>
      </aside>

      <main class="content-area">
        <header class="topbar">
          <div class="topbar-tabs">
            <span class="tab active">Tasks</span>
            <span class="tab">Calendar</span>
            <span class="tab">Projects</span>
          </div>
          <div class="topbar-actions">
            <div class="topbar-search"><span class="search-glyph"></span>Search tasks...</div>
            <button type="button" class="icon-button" aria-label="Notifications"></button>
            <button type="button" class="icon-button" aria-label="Settings"></button>
            <button type="button" class="avatar-button" aria-label="Profile">J</button>
          </div>
        </header>

        <section class="hero-copy">
          <h2>Good morning, Julian.</h2>
          <p>
            The studio is quiet and the light is perfect. You have
            ${selectedProject.todos.length} primary focuses for today's creative window.
          </p>
        </section>

        <section class="workspace-grid">
          <article class="focus-board">
            <div class="focus-head">
              <h3><span class="section-glyph"></span>Today's Focus</h3>
              <span>${today}</span>
            </div>
            <div class="todo-list"></div>
            <button class="add-moment" type="button">+ Add a moment to your day</button>
          </article>

          <article class="weekly-rhythm">
            <h3>Weekly Rhythm</h3>
            <div class="rhythm-bars" aria-hidden="true">
              <span style="height: 72px"></span>
              <span style="height: 92px"></span>
              <span style="height: 108px"></span>
              <span class="active" style="height: 84px"></span>
              <span style="height: 100px"></span>
              <span style="height: 52px"></span>
            </div>
            <div class="rhythm-days">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>
          </article>
        </section>
      </main>

      <aside class="right-rail">
        <article class="reflection-card">
          <h3>Daily Reflection</h3>
          <p>
            "Creativity is the natural extension of our inner enthusiasm."
          </p>
          <label for="reflection-note">How do you feel today?</label>
          <div class="mood-row" aria-label="Mood options">
            <button type="button">✨</button>
            <button type="button">🌿</button>
            <button type="button">💧</button>
          </div>
          <textarea id="reflection-note" placeholder="Jot down a thought..."></textarea>
        </article>

        <article class="spaces-card">
          <div class="spaces-head">
            <h3>Active Spaces</h3>
            <button type="button">View All</button>
          </div>
          <div class="active-spaces-list"></div>
        </article>

        <article class="schedule-card">
          <div class="schedule-head">
            <div class="schedule-date-block">
              <span class="schedule-month">${scheduleMonth}</span>
              <span class="schedule-num">${scheduleDay}</span>
            </div>
            <div class="schedule-info">
              <div class="schedule-day">${weekday}</div>
              <p>2 events today</p>
            </div>
          </div>
          <div class="event-pill">14:00 Workshop Sync</div>
          <div class="event-pill">16:30 Design Review</div>
        </article>
      </aside>
    </div>
  `;

  renderProjects();
  renderTodos();
  bindProjectFormEvents();
}

function renderProjects() {
  const projectList = document.querySelector(".project-list");
  const activeSpacesList = document.querySelector(".active-spaces-list");

  projectList.innerHTML = "";
  activeSpacesList.innerHTML = "";

  const spaceCategories = ["BRAND STUDIO", "PERSONAL", "CREATIVE", "TEAM"];

  state.projects.forEach((project, i) => {
    const projectButton = document.createElement("button");
    projectButton.classList.add("project-button");

    const spaceButton = document.createElement("button");
    spaceButton.classList.add("space-item");

    if (project.id === state.selectedProjectId) {
      projectButton.classList.add("active");
      spaceButton.classList.add("active");
    }

    projectButton.textContent = project.name;

    const categoryLabel = document.createElement("span");
    categoryLabel.classList.add("space-label");
    categoryLabel.textContent = spaceCategories[i % spaceCategories.length];
    spaceButton.append(categoryLabel, document.createTextNode(project.name));

    projectButton.addEventListener("click", () => {
      state.selectedProjectId = project.id;
      renderApp();
    });

    spaceButton.addEventListener("click", () => {
      state.selectedProjectId = project.id;
      renderApp();
    });

    projectList.appendChild(projectButton);
    activeSpacesList.appendChild(spaceButton);
  });
}

function renderTodos() {
  const todoList = document.querySelector(".todo-list");
  const selectedProject = getSelectedProject();

  todoList.innerHTML = "";

  if (selectedProject.todos.length === 0) {
    todoList.innerHTML = `<p class="empty-state">No tasks yet in this project.</p>`;
    return;
  }

  selectedProject.todos.forEach((todo, index) => {
    const todoItem = document.createElement("article");
    todoItem.classList.add("todo-item");
    todoItem.style.setProperty("--item-index", index);

    const content = document.createElement("div");
    content.classList.add("todo-item-content");

    const title = document.createElement("h4");
    title.textContent = todo.title;

    const description = document.createElement("p");
    description.textContent = todo.description || "No description";

    content.append(title, description);

    const meta = document.createElement("div");
    meta.classList.add("todo-item-meta");

    const statusDot = document.createElement("span");
    statusDot.classList.add("status-dot", todo.priority);

    const priority = document.createElement("span");
    priority.classList.add("priority-pill", todo.priority);
    priority.textContent = todo.priority.toUpperCase();

    const dueDate = document.createElement("span");
    dueDate.classList.add("due-date");
    dueDate.textContent = formatDueDate(todo.dueDate);

    meta.append(priority, dueDate);
    todoItem.append(statusDot, content, meta);

    todoList.appendChild(todoItem);
  });
}

function bindProjectFormEvents() {
  const newProjectButton = document.querySelector(".new-project-button");
  const newProjectForm = document.querySelector(".new-project-form");
  const cancelProjectButton = document.querySelector(".cancel-project-button");

  newProjectButton.addEventListener("click", () => {
    newProjectForm.classList.remove("hidden");
    newProjectButton.classList.add("hidden");
  });

  cancelProjectButton.addEventListener("click", () => {
    newProjectForm.reset();
    newProjectForm.classList.add("hidden");
    newProjectButton.classList.remove("hidden");
  });

  newProjectForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(newProjectForm);
    const projectName = formData.get("projectName").trim();

    if (!projectName) return;

    const newProject = createProject(projectName);

    state.projects.push(newProject);
    state.selectedProjectId = newProject.id;

    renderApp();
  });
}
