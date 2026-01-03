const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const counter = document.getElementById("taskCounter");
const toggleBtn = document.getElementById("themeToggle");
const app = document.getElementById("app");

// Add task button
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Dark / Light Toggle
toggleBtn.addEventListener("click", () => {
    app.classList.toggle("light");
    toggleBtn.textContent = app.classList.contains("light") ? "🌞" : "🌙";
});

function addTask() {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskInput.value;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑";
    deleteBtn.className = "delete";

    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed");
        updateCounter();
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateCounter();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
    taskInput.value = "";
    updateCounter();
}

function updateCounter() {
    const total = taskList.children.length;
    const completed = document.querySelectorAll(".completed").length;
    counter.textContent = `Total: ${total} | Completed: ${completed}`;
}
