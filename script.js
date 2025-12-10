// USER LOGIN SYSTEM =======================================

window.onload = function() {
    let user = JSON.parse(localStorage.getItem("user"));
    if (user) showTaskPage();
};

function register() {
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPass").value;

    if (!name || !email || !pass) {
        alert("All fields required");
        return;
    }

    let user = { name, email, pass };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registered Successfully!");
    showLogin();
}

function login() {
    let email = document.getElementById("logEmail").value;
    let pass = document.getElementById("logPass").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) return alert("No user found. Please register.");

    if (user.email === email && user.pass === pass) {
        alert("Login successful!");
        showTaskPage();
    } else {
        alert("Invalid credentials");
    }
}

function showLogin() {
    document.getElementById("registerBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

function showRegister() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
}

function logout() {
    localStorage.removeItem("user");
    location.reload();
}

// TASK MANAGER =============================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingIndex = null;

function showTaskPage() {
    document.getElementById("auth-box").style.display = "none";
    document.getElementById("taskManager").style.display = "block";
    loadTasks();
}

// OPEN / CLOSE TASK FORM
function openTaskForm() {
    editingIndex = null;
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskForm").style.display = "block";
}

function closeTaskForm() {
    document.getElementById("taskForm").style.display = "none";
}

// SAVE NEW OR EDITED TASK
function saveTask() {
    let title = document.getElementById("taskTitle").value;
    let desc = document.getElementById("taskDesc").value;

    if (!title || !desc) {
        alert("Fields cannot be empty");
        return;
    }

    if (editingIndex !== null) {
        tasks[editingIndex].title = title;
        tasks[editingIndex].desc = desc;
    } else {
        tasks.push({ title, desc, completed: false });
    }

    localStorage.setItem("tasks", JSON.stringify(tasks));
    closeTaskForm();
    loadTasks();
}

// DISPLAY TASKS
function loadTasks() {
    let pendingDiv = document.getElementById("pendingList");
    let completedDiv = document.getElementById("completedList");

    pendingDiv.innerHTML = "";
    completedDiv.innerHTML = "";

    tasks.forEach((task, index) => {
        let div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
            <h4>#${index + 1} - ${task.title}</h4>
            <p>${task.desc}</p>
            <button onclick="editTask(${index})">Edit</button>
            ${task.completed ? "" : `<button onclick="markCompleted(${index})">Complete</button>`}
            <button onclick="deleteTask(${index})">Delete</button>
        `;

        if (task.completed) completedDiv.appendChild(div);
        else pendingDiv.appendChild(div);
    });
}

// EDIT TASK
function editTask(i) {
    editingIndex = i;
    document.getElementById("taskTitle").value = tasks[i].title;
    document.getElementById("taskDesc").value = tasks[i].desc;
    document.getElementById("taskForm").style.display = "block";
}

// DELETE TASK
function deleteTask(i) {
    tasks.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

// MARK AS COMPLETED
function markCompleted(i) {
    tasks[i].completed = true;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}
