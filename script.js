const taskInput = document.getElementById("task-input");
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const btnAll = document.getElementById("btn-all");
const btnCompleted = document.getElementById("btn-completed");
const btnPending = document.getElementById("btn-pending");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(filter = "all") {
  taskList.innerHTML = "";
  let filterList = tasks;

  // if (filter === "completed") {
  //   filterList = tasks.filter((task) => task.completed);
  // } else if (filter === "pending") {
  //   filterList = tasks.filter((task) => !task.completed);
  // }
  if (filter === "completed")
    filterList = tasks.filter((task) => task.completed);
  if (filter === "pending")
    filterList = tasks.filter((task) => !task.completed);

  filterList.forEach((task) => {
    const li = document.createElement("li");

    li.innerHTML = `<div class="flex justify-between items-center border p-2 my-2 rounded-md">
        <span class="${task.completed ? "line-through" : ""}">${
      task.text
    }</span>
         <button
          onclick="toggleTask(${task.id})">
         ${task.completed ? "Undo" : "completed"}
        </button> 
        
        <button
          onclick="deleteTask(${task.id})">
             Delete
        </button> 
        </div>`;
    taskList.appendChild(li);
  });
}

btnAll.addEventListener("click", function (e) {
  e.preventDefault();
  renderTasks("all");
});
btnCompleted.addEventListener("click", function (e) {
  e.preventDefault();
  renderTasks("completed");
});

btnPending.addEventListener("click", function (e) {
  e.preventDefault();
  renderTasks("pending");
});

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = taskInput.value.trim();

  if (text) {
    const task = {
      id: Date.now(),
      text,
      completed: false,
    };

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    // clear the input
    taskInput.value = "";
    renderTasks();
  }
});

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();
