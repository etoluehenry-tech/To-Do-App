const LOCAL_STORAGE_KEY = "todos";
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
let taskarray = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];

const createTaskUI = (task) => {
    let li = document.createElement("li");
    li.innerHTML = task.title;

    if (task.isCompleted) {
        li.classList.add("checked");
    }

    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    li.addEventListener("click", function (e) {
        if (e.target.tagName === "LI") {
            e.target.classList.toggle("checked");
        }
        else if (e.target.tagName === "SPAN") {
            e.target.parentElement.remove();
        }

       

        task.isCompleted = !task.isCompleted;
        updateDB()
    }, false);
}

function addTask() {
    let task = inputBox?.value?.trim();
    if (task === '') return

    const taskObject = {
        title: task,
        isCompleted: false
    }

    createTaskUI(taskObject)
    inputBox.value = "";
    saveTodo(taskObject);
}


// listContainer.addEventListener("click", function (e) {
//     if (e.target.tagName === "LI") {
//         e.target.classList.toggle("checked");
//         saveTodo()
//     }
//     else if (e.target.tagName === "SPAN") {
//         e.target.parentElement.remove();
//         saveTodo()
//     }
// }, false);

function saveTodo(task) {
    taskarray.push(task);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(taskarray));
}

function updateDB() {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(taskarray));
}

function showTodo() {
    taskarray = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];

    taskarray.forEach((task) => {
        createTaskUI(task)
    })
}

showTodo();
