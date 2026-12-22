
// Selecting HTML elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");
const taskLabel = document.getElementById("taskLabel");

const clearCompletedButton =
    document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter");

// Store tasks

let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

let currentFilter = "all";

// Display date

const today = new Date();

document.getElementById("dayName").textContent =
    today.toLocaleDateString("en-US", {
        weekday: "long"
    });

document.getElementById("dateText").textContent =
    today.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Save tasks in Local Storage

function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// Add new task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    tasks.unshift({
        id: Date.now(),
        text: taskText,
        completed: false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

});

// Display tasks

function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(function(task) {

        // Create list element

        const li = document.createElement("li");

        li.className = "task-item" +
            (task.completed ? " completed" : "");

        // Create checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        // Create task text

        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.text;

        // Create delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "×";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        // Add elements to list

        li.append(checkbox, span, deleteButton);

        taskList.appendChild(li);

    });

    // Calculate task statistics

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = tasks.filter(
        task => !task.completed
    ).length;

    // Update summary cards

    totalCount.textContent = tasks.length;

    completedCount.textContent = completed;

    pendingCount.textContent = pending;

    taskLabel.textContent =
        `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

    // Show empty message when necessary

    emptyState.classList.toggle(
        "hidden",
        filteredTasks.length > 0
    );

    if (tasks.length === 0) {

        emptyState.querySelector("h3").textContent =
            "No tasks here yet";

        emptyState.querySelector("p").textContent =
            "Add a task above and make today count.";

    } else if (filteredTasks.length === 0) {

        emptyState.querySelector("h3").textContent =
            "Nothing to show";

        emptyState.querySelector("p").textContent =
            "There are no tasks in this filter.";

    }

}

// Mark task as completed or pending

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;

    });

    saveTasks();

    renderTasks();

}

// Delete a task

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}

// Filter tasks

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});

// Clear completed tasks

clearCompletedButton.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    renderTasks();

});

// Display saved tasks when page loads

renderTasks();
