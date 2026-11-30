const STORAGE_KEY = "todoItems";

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const inputError = document.querySelector("#input-error");
const todoList = document.querySelector("#todo-list");
const filterButtons = document.querySelectorAll("[data-filter]");
const progressText = document.querySelector("#progress-text");
const progressDetail = document.querySelector("#progress-detail");
const progressBar = document.querySelector("#progress-bar");
const progressWrapper = document.querySelector('[role="progressbar"]');

let todos = loadTodos();
let currentFilter = "all";

function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        typeof item.completed === "boolean",
    );
  } catch (error) {
    console.warn("저장된 할 일을 불러오지 못했습니다.", error);
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.warn("할 일을 저장하지 못했습니다.", error);
  }
}

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function setInputError(message) {
  const hasError = Boolean(message);
  todoInput.classList.toggle("is-invalid", hasError);
  todoInput.setAttribute("aria-invalid", String(hasError));
  inputError.textContent = message;
  inputError.classList.toggle("hidden", !hasError);
}

function getFilteredTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

function updateProgress() {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  progressText.textContent = `${percentage}%`;
  progressDetail.textContent = `${completed}개 완료 / 전체 ${total}개`;
  progressBar.style.width = `${percentage}%`;
  progressWrapper.setAttribute("aria-valuenow", String(percentage));
}

function render() {
  todoList.replaceChildren();
  const filteredTodos = getFilteredTodos();

  if (filteredTodos.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";
    emptyState.textContent =
      todos.length === 0 ? "할 일이 없습니다" : "표시할 할 일이 없습니다";
    todoList.append(emptyState);
  } else {
    filteredTodos.forEach((todo) => {
      const item = document.createElement("li");
      item.className = `todo-item${todo.completed ? " completed" : ""}`;
      item.dataset.id = todo.id;

      const checkbox = document.createElement("input");
      checkbox.className = "todo-toggle";
      checkbox.type = "checkbox";
      checkbox.checked = todo.completed;
      checkbox.setAttribute("aria-label", "완료 상태 토글");

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = todo.text;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-button";
      deleteButton.type = "button";
      deleteButton.textContent = "삭제";
      deleteButton.setAttribute("aria-label", `"${todo.text}" 삭제`);

      item.append(checkbox, text, deleteButton);
      todoList.append(item);
    });
  }

  updateProgress();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();

  if (!text) {
    setInputError("할 일을 입력하세요.");
    todoInput.focus();
    return;
  }

  todos.unshift({
    id: createId(),
    text,
    completed: false,
  });

  todoInput.value = "";
  setInputError("");
  currentFilter = "all";
  filterButtons.forEach((button) => {
    const isAll = button.dataset.filter === "all";
    button.classList.toggle("active", isAll);
    button.setAttribute("aria-pressed", String(isAll));
  });
  saveTodos();
  render();
  todoInput.focus();
});

todoInput.addEventListener("input", () => {
  if (todoInput.value.trim()) {
    setInputError("");
  }
});

todoList.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".todo-toggle");
  if (!checkbox) return;

  const item = checkbox.closest(".todo-item");
  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) return;

  todo.completed = checkbox.checked;
  saveTodos();
  render();
});

todoList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-button");
  if (!deleteButton) return;

  const item = deleteButton.closest(".todo-item");
  todos = todos.filter((todo) => todo.id !== item.dataset.id);
  saveTodos();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    render();
  });
});

render();
