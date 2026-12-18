let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const template = document.querySelector("#to-do__item-template");

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : items;
}

function getTasksFromDOM() {
  const tasks = [];
  const texts = listElement.querySelectorAll(".to-do__item-text");
  texts.forEach((text) => tasks.push(text.textContent));
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    updateTasks();
  });

  duplicateButton.addEventListener("click", () => {
    listElement.prepend(createItem(textElement.textContent));
    updateTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    item = textElement.textContent.trim() || item;
    textElement.textContent = item;
    updateTasks();
  });

  return clone;
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = inputElement.value.trim();
  if (!task) return;

  listElement.prepend(createItem(task));
  updateTasks();
  formElement.reset();
  inputElement.focus();
});

items = loadTasks();
items.forEach((item) => listElement.append(createItem(item)));
