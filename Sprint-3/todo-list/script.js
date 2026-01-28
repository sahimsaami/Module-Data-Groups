let todos = [
  { task: "Wash the dishes", completed: false },
  { task: "Do the shopping", completed: false },
];

function populateTodoList(todosArray) {
  const list = document.getElementById("todo-list");
  if (!list) return;

  list.innerHTML = "";

  todosArray.forEach((todo, index) => {
    const li = document.createElement("li");

    const todoText = document.createElement("span");
    todoText.innerText = todo.task;

    li.style.textDecoration = todo.completed ? "line-through" : "none";

    // ✅ Tick icon
    const tickIcon = document.createElement("i");
    tickIcon.className = "fa fa-check";
    tickIcon.addEventListener("click", () => {
      todo.completed = !todo.completed;
      li.style.textDecoration = todo.completed ? "line-through" : "none";
    });

    // 🗑 Trash icon
    const trashIcon = document.createElement("i");
    trashIcon.className = "fa fa-trash";
    trashIcon.addEventListener("click", () => {
      todos.splice(index, 1);
      populateTodoList(todos);
    });

    li.appendChild(todoText);
    li.appendChild(tickIcon);
    li.appendChild(trashIcon);
    list.appendChild(li);
  });
}

// Initial render
populateTodoList(todos);

// Add todo
document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();

  const input = document.getElementById("todoInput");
  const text = input.value.trim();

  if (text !== "") {
    todos.push({ task: text, completed: false });
    populateTodoList(todos);
    input.value = "";
  }
});

// Remove all completed
document
  .getElementById("remove-all-completed")
  .addEventListener("click", function () {
    todos = todos.filter(todo => !todo.completed);
    populateTodoList(todos);
  });

