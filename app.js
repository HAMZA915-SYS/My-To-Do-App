// SELECT ELEMENTS
const input = document.getElementById("new-task");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const alertContainer = document.getElementById("alert-container");

// TASK DATA
let tasks = [];
let currentFilter = "all";

// EVENT LISTENERS
addBtn.addEventListener("click", handleAddTask);
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") handleAddTask();
});

document
  .getElementById("filter-all")
  .addEventListener("click", () => setFilter("all"));
document
  .getElementById("filter-active")
  .addEventListener("click", () => setFilter("active"));
document
  .getElementById("filter-completed")
  .addEventListener("click", () => setFilter("completed"));

// INITIAL LOAD
loadTasks();
renderTasks();

// ALERT FUNCTION
function showAlert(message, type = "error", duration = 2000) {
  const alertBox = document.createElement("div");
  alertBox.className = "alert-box";
  if (type === "success") alertBox.style.background = "#10b981";
  alertBox.textContent = message;
  alertContainer.appendChild(alertBox);

  setTimeout(() => alertBox.classList.add("show"), 50);
  setTimeout(() => {
    alertBox.classList.remove("show");
    setTimeout(() => alertBox.remove(), 500);
  }, duration);
}

// FILTER FUNCTION
function setFilter(filter) {
  currentFilter = filter;
  document
    .querySelectorAll(".filter-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document.getElementById(`filter-${filter}`).classList.add("active");
  renderTasks();
}

// ADD TASK
function handleAddTask() {
  const text = input.value.trim();
  if (text === "") {
    showAlert("Task cannot be empty!", "error");
    return;
  }
  const newTask = { id: Date.now(), text: text, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
  input.value = "";
  input.focus();
  showAlert("Task added!", "success");
}

// RENDER TASKS
function renderTasks() {
  taskList.innerHTML = "";
  let filtered = tasks;
  if (currentFilter === "active") filtered = tasks.filter((t) => !t.completed);
  if (currentFilter === "completed")
    filtered = tasks.filter((t) => t.completed);

  if (filtered.length === 0) {
    emptyState.style.display = "block";
    return;
  } else emptyState.style.display = "none";

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.style.opacity = "0";
    li.style.transform = "translateX(30px)";
    setTimeout(() => {
      li.style.transition = "all 0.4s ease";
      li.style.opacity = "1";
      li.style.transform = "translateX(0)";
    }, 50);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleComplete(task.id));

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = task.text;
    if (task.completed) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.6";
    }

    const delBtn = document.createElement("button");
    delBtn.className = "btn-small";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      deleteTask(task.id);
      showAlert("Task deleted", "error");
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

// TOGGLE COMPLETE
function toggleComplete(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

//  DELETE TASK 
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

//  LOCALSTORAGE
function saveTasks() {
  localStorage.setItem("todo-tasks", JSON.stringify(tasks));
}
function loadTasks() {
  const data = localStorage.getItem("todo-tasks");
  tasks = data ? JSON.parse(data) : [];
}

// Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.transition = "opacity 0.5s ease";
    setTimeout(() => (loader.style.display = "none"), 500);
  }, 800);
});
