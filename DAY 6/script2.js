let totalTask = 0;
let completedTask = 0;

const totalTaskDisplay = document.getElementById("totalTask");
const completedTaskDisplay = document.getElementById("completedTask");
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const deleteAllButton = document.getElementById("deleteTask");
const taskList = document.getElementById("taskList");

function updateCounters() {
    totalTaskDisplay.textContent = totalTask;
    completedTaskDisplay.textContent = completedTask;
}


deleteAllButton.addEventListener("click", () => {
    taskList.innerHTML = "";
    totalTask = 0;
    completedTask = 0;
    updateCounters();
});


addTaskButton.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text !== "") {
        totalTask++;
        displayTask(text);
        updateCounters();
        taskInput.value = "";
        taskInput.focus();
    }
});


taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTaskButton.click();
    }
});

function displayTask(text) {
    const li = document.createElement("li");
    li.className = "task-item";

    li.innerHTML = `
        <label class="task-name">
            <input type="checkbox" class="task-checkbox">
            <span class="custom-check"><span aria-hidden="true">✓</span></span>
            <span class="task-text"></span>
        </label>
        <button type="button" class="delete-button" aria-label="Delete task">🗑</button>
    `;

    li.querySelector(".task-text").textContent = text;
    li.querySelector(".delete-button").setAttribute("aria-label", `Delete ${text}`);

    const checkbox = li.querySelector(".task-checkbox");
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            completedTask++;
        } else {
            completedTask--;
        }
        updateCounters();
    });
    const deleteBtn = li.querySelector(".delete-button");
    deleteBtn.addEventListener("click", () => {
        deleteTask(li, checkbox.checked);
    });

    taskList.appendChild(li);
}

function deleteTask(taskItem, wasCompleted) {
    taskItem.remove();
    totalTask--;
    if (wasCompleted) {
        completedTask--;
    }
    updateCounters();
}