
let tasks = [];

function addTask() {

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);

    taskInput.value = "";

    displayTasks();
}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = tasks[i];

        let editBtn = document.createElement("button");

        editBtn.innerHTML = "Edit";

        editBtn.onclick = function() {
            editTask(i);
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.innerHTML = "Delete";

        deleteBtn.onclick = function() {
            deleteTask(i);
        };

        li.appendChild(editBtn);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    }
}

function editTask(index) {

    let updatedTask = prompt("Enter updated task:");

    if (updatedTask !== null && updatedTask.trim() !== "") {

        tasks[index] = updatedTask.trim();

        displayTasks();
    }
}

function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}

function resetList() {

    tasks = [];

    displayTasks();
}
