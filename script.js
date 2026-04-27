let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const addTaskBtn = document.getElementById("add-task");
const modal = document.getElementById("modal");
const taskConfirm = document.getElementById("task-confirm");
const modalCloseBtn = document.getElementById("modal-close-btn");
const taskEl = document.getElementById("task-container")
const formEl = document.getElementById("form");
const input = document.getElementById("input");
const taskCompEl = document.getElementById("task-comp");

addTaskBtn.addEventListener("click", function() {
    modal.style.display = 'block';
});

modalCloseBtn.addEventListener("click", function() {
    modal.style.display = 'none';
});

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

function renderTasks() {
    taskEl.innerHTML = "";

    tasks.forEach((task, index) => {
        const newTask = document.createElement("div");
        newTask.classList.add("new-task");

        newTask.innerHTML = `
            <button class="task-comp" data-index="${index}"></button>
            <p>${task}</p>
        `;

        taskEl.appendChild(newTask);
    });
}

formEl.addEventListener("submit", function(e) {
    e.preventDefault();

    const task = input.value;

    if (task) {
        tasks.push(task);     // add to array
        saveTasks();          // save to localStorage
        renderTasks();        // update UI
    }

    modal.style.display = 'none';
    input.value = "";
});

    taskEl.addEventListener("click", function(e) {
    if (e.target.classList.contains("task-comp")) {
        const index = e.target.dataset.index;

        tasks.splice(index, 1); // remove from array
        saveTasks();            // update storage
        renderTasks();          // re-render
    }
});


renderTasks(); 