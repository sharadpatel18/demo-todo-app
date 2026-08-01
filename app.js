// Todo App - v1
// Features implemented: add, edit, check/uncheck
// NOTE: delete is NOT implemented yet in this version

let todos = [];

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  todos.push({ id: Date.now(), text, checked: false });
  todoInput.value = "";
  renderTodos();
}

function toggleCheck(id) {
  todos = todos.map(t => t.id === id ? { ...t, checked: !t.checked } : t);
  renderTodos();
}

function deleteTodo(id) {
  // BUG: filtered result is never assigned back to `todos`,
  // and renderTodos() is never called — so the UI never updates.
  const updatedTodos = todos.filter(t => t.id !== id);
}

function editTodo(id) {
  const todo = todos.find(t => t.id === id);
  const newText = prompt("Edit todo:", todo.text);
  if (newText !== null && newText.trim() !== "") {
    todos = todos.map(t => t.id === id ? { ...t, text: newText.trim() } : t);
    renderTodos();
  }
}

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = todo.checked ? "checked" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.checked;
    checkbox.onclick = () => toggleCheck(todo.id);

    const span = document.createElement("span");
    span.textContent = todo.text;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTodo(todo.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTodo(todo.id);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

addBtn.addEventListener("click", addTodo);
