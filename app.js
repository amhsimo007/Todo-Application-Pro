const form = document.getElementById("form");
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-button");
const tasksListUl = document.getElementById("tasks-list");

let allTask = getTask();
updateTaskList();

form.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask();
})

function updateTaskList() {
    tasksListUl.innerHTML = "";
    allTask.forEach((task, taskIndex) => {
        taskItem = createTaskItem(task, taskIndex);
        tasksListUl.appendChild(taskItem);
    })
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText.length > 0) {
        const taskObject = {
            text: taskText,
            completed: false
        }
        allTask.push(taskObject);
        updateTaskList();
        saveTask()
        taskInput.value = "";
    }
}

function createTaskItem(task, taskIndex) {
    const taskId = "task-" + taskIndex;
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
                    <button class="delete-button" id="delete-button">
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
    const deleteButton = taskLi.querySelector("#delete-button");
    deleteButton.addEventListener("click", function () {
        deleteTaskItem(taskIndex);
    })
    const checkbox = taskLi.querySelector("input");
    checkbox.addEventListener("change", function () {
        allTask[taskIndex].completed = checkbox.checked;
        saveTask();
    })
    checkbox.checked = task.completed;
    return taskLi;
}

function saveTask() {
    const taskJson = JSON.stringify(allTask);
    localStorage.setItem("task", taskJson)
}

function getTask() {
    const task = localStorage.getItem("task") || "[]";
    return JSON.parse(task);
}

function deleteTaskItem(taskIndex) {
    allTask = allTask.filter((_, i) => i !== taskIndex);
    saveTask();
    updateTaskList();
}





















// addTaskButton.addEventListener("click", function () {
//     tasksList.innerHTML +=
//         `
// <li class="task">
//                     <input type="checkbox" id="task-one" />
//                     <label class="custom-checkbox" for="task-one">
//                         <svg
//                             fill="transparent"
//                             xmlns="http://www.w3.org/2000/svg"
//                             height="24px"
//                             viewBox="0 -960 960 960"
//                             width="24px"
//                             fill="#e3e3e3">
//                             <path
//                                 d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
//                         </svg>
//                     </label>
//                     <label for="task-one" class="task-text"
//                         >${taskInput.value}</label
//                     >
//                     <button class="delete-button">
//                         <svg
//                             fill="var(--secondary-color)"
//                             xmlns="http://www.w3.org/2000/svg"
//                             height="24px"
//                             viewBox="0 -960 960 960"
//                             width="24px"
//                             fill="#e3e3e3">
//                             <path
//                                 d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
//                         </svg>
//                     </button>
//                 </li>
// `
//     taskInput.value = "";
// })
