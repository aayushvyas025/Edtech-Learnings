document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM Content Loaded");
  const todoList = document.getElementById("todo-list");
  const todoInput = document.getElementById("user-input");
  const addTodoBtn = document.getElementById("add-btn");

  /**
   * Add Todo functionality:
   */
  function addTodo() {
    const todoItem = document.createElement("li");
    todoItem.style.padding = "5px";
    todoItem.innerHTML = `${todoInput.value} `;
    todoList.appendChild(todoItem);
    todoInput.value = "";

    todoComplete(todoItem);
  }

  /**
   *  todo-complete functionality:
   */
  function todoComplete(li) {
    li.addEventListener("click", () => {
      li.classList.toggle('toggle');
    });
  }

  /**
   * Event listeners
   *
   */

  addTodoBtn.addEventListener("click", addTodo);
  todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  });
});
