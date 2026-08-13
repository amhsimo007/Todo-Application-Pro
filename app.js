const form = document.getElementById("form");
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-button");
const tasksListUl = document.getElementById("tasks-list");
const cancelEditButton = document.getElementById("cancel-edit-button");
const filterButtons = document.querySelectorAll(".filter-button");
const tasksCount = document.getElementById("tasks-count");
const clearCompletedButton = document.getElementById("clear-completed-button");

let allTask = getTask();
let editingTaskId = null;
let currentFilter = "all";
updateTaskList();

form.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask();
})

function updateTaskList() {

    tasksListUl.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    filteredTasks.forEach(function (task) {

        const taskItem = createTaskItem(task);

        tasksListUl.appendChild(taskItem);
    })

    updateTaskCount();
}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText.length === 0) {
        return;
    }


    // =========================
    // EDIT
    // =========================

    if (editingTaskId !== null) {

        const task = allTask.find(function (item) {
            return item.id === editingTaskId;
        });

        if (!task) return;

        task.text = taskText;

        editingTaskId = null;
    }


    // =========================
    // ADD
    // =========================

    else {

        const taskObject = {
            id: crypto.randomUUID(),
            text: taskText,
            completed: false
        };

        allTask.push(taskObject);
    }


    saveTask();

    updateTaskList();

    taskInput.value = "";

    addTaskButton.textContent = "Add Task";
}

function createTaskItem(task) {
    const taskId = `task-${task.id}`;
    const taskLi = document.createElement("li");
    const taskText = task.text;
    taskLi.className = "task";
    taskLi.innerHTML = `
                        <input type="checkbox" id="${taskId}" />
                    <label class="custom-checkbox" for="${taskId}">
                        <svg
                            fill="transparent"
                            xmlns="http://www.w3.org/2000/svg"
                            height="24px"
                            viewBox="0 -960 960 960"
                            width="24px"
                            fill="#e3e3e3">
                            <path
                                d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
                        </svg>
                    </label>
                    <label for="${taskId}" class="task-text"
                        >${taskText}</label
                    >
                    <button class="edit-button">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height="24px"
                            viewBox="0 -960 960 960"
                            width="24px"
                            fill="#e3e3e3">
                            <path
                             d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                        </svg>
                    </button>
                    <button class="delete-button">
                        <svg
                            fill="var(--secondary-color)"
                            xmlns="http://www.w3.org/2000/svg"
                            height="24px"
                            viewBox="0 -960 960 960"
                            width="24px"
                            fill="#e3e3e3">
                            <path
                                d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                        </svg>
                    </button>
    `
    const editButton = taskLi.querySelector(".edit-button");
    editButton.addEventListener("click", function () {
        editTaskItem(task.id);
    })

    const deleteButton = taskLi.querySelector(".delete-button");
    deleteButton.addEventListener("click", function () {
        deleteTaskItem(task.id);
    })

    const checkbox = taskLi.querySelector("input");
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", function () {
        const currentTask = allTask.find(function (item) {
            return item.id === task.id;
        });

        if (!currentTask) return;

        currentTask.completed = checkbox.checked;

        saveTask();
    })

    return taskLi;
}

function saveTask() {
    const taskJson = JSON.stringify(allTask);
    localStorage.setItem("task", taskJson)
}

function getTask() {

    const task = localStorage.getItem("task");

    if (!task) {
        return [];
    }

    try {

        const parsedTask = JSON.parse(task);

        if (!Array.isArray(parsedTask)) {
            return [];
        }

        return parsedTask.map(function (task) {

            return {
                id: task.id || crypto.randomUUID(),
                text: task.text,
                completed: Boolean(task.completed)
            };
        });

    } catch (error) {

        console.error("Invalid task data:", error);

        return [];
    }
}

function deleteTaskItem(taskId) {

    allTask = allTask.filter(function (task) {
        return task.id !== taskId;
    });

    saveTask();

    updateTaskList();
}

function editTaskItem(taskId) {

    const task = allTask.find(function (item) {
        return item.id === taskId;
    });

    if (!task) return;

    editingTaskId = taskId;

    taskInput.value = task.text;

    addTaskButton.textContent = "Edit Task";

    taskInput.focus();
}

cancelEditButton.addEventListener("click", function () {
    cancelEdit();
});

function cancelEdit() {

    editingTaskId = null;

    taskInput.value = "";

    addTaskButton.textContent = "Add Task";
}

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        updateFilterButtons();

        updateTaskList();
    });
});

function updateFilterButtons() {

    filterButtons.forEach(function (button) {

        const filter = button.dataset.filter;

        button.classList.toggle("active", filter === currentFilter);
    });
}

function getFilteredTasks() {

    if (currentFilter === "active") {

        return allTask.filter(function (task) {
            return !task.completed;
        });
    }

    if (currentFilter === "completed") {

        return allTask.filter(function (task) {
            return task.completed;
        });
    }

    return allTask;
}

function updateTaskCount() {

    const activeTasks = allTask.filter(function (task) {
        return !task.completed;
    });

    const count = activeTasks.length;

    tasksCount.textContent =
        `${count} ${count === 1 ? "task" : "tasks"} left`;
}

clearCompletedButton.addEventListener("click", function () {

    clearCompletedTasks();

});

function clearCompletedTasks() {

    allTask = allTask.filter(function (task) {
        return !task.completed;
    });

    saveTask();

    updateTaskList();
}