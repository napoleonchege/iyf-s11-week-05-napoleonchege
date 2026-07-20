// =========================
// SELECT ELEMENTS
// =========================

// Get the form
const form = document.getElementById("todo-form");

// Get the text input
const input = document.getElementById("todo-input");

// Get the task list
const list = document.getElementById("todo-list");

// Get the task counter
const taskCount = document.getElementById("task-count");


// =========================
// UPDATE TASK COUNTER
// =========================

// Update the number of tasks
function updateTaskCount() {

    const totalTasks = list.children.length;

    taskCount.textContent = `Tasks: ${totalTasks}`;

}


// =========================
// SAVE TASKS
// =========================

// Save all tasks to Local Storage
function saveTasks() {

    const tasks = [];

    // Loop through all tasks
    list.querySelectorAll("li").forEach(function (li) {

        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("span").classList.contains("completed")
        });

    });

    // Save to Local Storage
    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// =========================
// LOAD TASKS
// =========================

// Load saved tasks
function loadTasks() {

    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(function (task) {

        // Create a list item
        const li = document.createElement("li");

        // Create the task text
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Restore completed tasks
        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Create delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        // Add elements to the list item
        li.appendChild(taskText);
        li.appendChild(deleteBtn);

        // Add list item to the page
        list.appendChild(li);

    });

}


// =========================
// ADD NEW TASK
// =========================

// Listen for form submission
form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get task text
    const task = input.value.trim();

    // Prevent empty tasks
    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    // Create a list item
    const li = document.createElement("li");

    // Create task text
    const taskText = document.createElement("span");
    taskText.textContent = task;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Add task text and delete button
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    // Add task to the list
    list.appendChild(li);

    // Update task counter
    updateTaskCount();

    // Save tasks
    saveTasks();

    // Clear input
    input.value = "";

    // Return cursor to input
    input.focus();

});


// =========================
// EVENT DELEGATION
// =========================

// Listen for clicks on the task list
list.addEventListener("click", function (event) {

    // Mark task as completed
    if (event.target.tagName === "SPAN") {

        event.target.classList.toggle("completed");

        saveTasks();

    }

    // Delete task
    if (event.target.tagName === "BUTTON") {

        event.target.parentElement.remove();

        updateTaskCount();

        saveTasks();

    }

});


// =========================
// INITIALIZE APPLICATION
// =========================

// Load saved tasks
loadTasks();

// Update the task counter
updateTaskCount();