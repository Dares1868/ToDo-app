const form = document.querySelector(".js--form");
const input = document.querySelector(".js--form__input");
const list = document.querySelector(".js--todos-wrapper");

let todos = JSON.parse(sessionStorage.getItem("todos")) || [];

function saveTodos() {
  sessionStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    if (todo.done) li.classList.add("todo-item--checked");
    li.setAttribute("data-id", todo.id);
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.marginBottom = "8px";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.classList.add("todo-item__description");
    text.textContent = todo.text;

    const delBtn = document.createElement("button");
    delBtn.classList.add("todo-item__delete");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.append(checkbox, text, delBtn);
    list.appendChild(li);
  });
}

function addTodo(text) {
  const newTodo = {
    id: Date.now(),
    text: text || "Without name",
    done: false,
  };
  todos.push(newTodo);
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  saveTodos();
  renderTodos();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (value) {
    addTodo(value);
    input.value = "";
  }
});

renderTodos();
