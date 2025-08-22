function addTask(task, completed = false) {
    let taskList = document.querySelector(".list")
    let taskElement = document.createElement('li')
    taskElement.className = 'task-element'

    taskElement.innerHTML =
        `<span class='task-text'>${task}</span>
                    <div>
                        <button class="completed-task"><img src="tick.svg" alt="" class="complete"></button>
                        <button class="delete-task"><img src="cross.svg" alt="" class="delete"></button>
                    </div>`

    if (completed) {
        taskElement.querySelector(".task-text").classList.add('completed')
    }
    taskElement.querySelector('.completed-task').addEventListener("click", () => {
        taskElement.querySelector(".task-text").classList.toggle('completed')
        saveTask()
    })

    taskElement.querySelector('.delete-task').addEventListener("click", () => {
        taskList.removeChild(taskElement)
        saveTask()
    })

    taskList.appendChild(taskElement)
    saveTask()
}


function saveTask() {
    let tasks = []

    document.querySelectorAll('.task-element').forEach(taskElement => {
        tasks.push({
            text: taskElement.querySelector('.task-text').innerText,
            completed: taskElement.querySelector(".task-text").classList.contains('completed')
        })
    })

    localStorage.setItem('tasks', JSON.stringify(tasks))
}

function loadTasks() {
    let savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(task => addTask(task.text, task.completed));
}

const btn = document.querySelector(".add-task-button")

btn.addEventListener("click", () => {
    const task = document.getElementById('task').value.trim()
    if (task) {
        addTask(task)
        document.getElementById('task').value = "";
    }
})

document.querySelector('#task').addEventListener("keypress", (event) => {
    if (event.key === 'Enter') {
        const task = document.getElementById('task').value.trim()
        if (task) {
            addTask(task)
            document.getElementById('task').value = "";
        }
    }
})

window.addEventListener("load", loadTasks);