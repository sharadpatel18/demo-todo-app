// Old helper functions from an earlier version of the todo storage logic.
// NOTE: this file is no longer imported anywhere in index.html or app.js.
// Left here after a refactor — candidate for deletion.

function saveTodosToLocalStorage(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodosFromLocalStorage() {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
}

function clearAllTodos() {
  localStorage.removeItem("todos");
}
