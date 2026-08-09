// ==========================================
// GESTOR DE TAREAS CLOUD
// ==========================================

// Obtener elementos del HTML
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const filterTasks = document.getElementById("filterTasks");
const emptyMessage = document.getElementById("emptyMessage");

// Recuperar tareas guardadas en el navegador
let tasks = JSON.parse(localStorage.getItem("cloudTasks")) || [];

// ==========================================
// GUARDAR TAREAS
// ==========================================

function saveTasks() {
    localStorage.setItem("cloudTasks", JSON.stringify(tasks));
}

// ==========================================
// MOSTRAR TAREAS
// ==========================================

function renderTasks() {

    // Eliminar tareas anteriores
    const existingTasks = document.querySelectorAll(".task");

    existingTasks.forEach(task => task.remove());

    // Obtener filtro seleccionado
    const filter = filterTasks.value;

    let filteredTasks = tasks;

    if (filter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    // Mostrar mensaje cuando no existen tareas
    if (filteredTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    // Crear cada tarea
    filteredTasks.forEach(task => {

        const taskElement = document.createElement("div");

        taskElement.className = "task";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        taskElement.innerHTML = `
            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                >

                <span class="task-text">
                    ${escapeHTML(task.text)}
                </span>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTask(${task.id})"
            >
                Eliminar
            </button>
        `;

        taskList.appendChild(taskElement);
    });

    updateCounter();
}

// ==========================================
// AGREGAR TAREA
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    renderTasks();

    taskInput.focus();
});

// ==========================================
// COMPLETAR / DESCOMPLETAR TAREA
// ==========================================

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

// ==========================================
// ELIMINAR TAREA
// ==========================================

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();
}

// ==========================================
// CONTADOR
// ==========================================

function updateCounter() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    if (total === 0) {
        taskCounter.textContent = "0 tareas";
        return;
    }

    taskCounter.textContent =
        `${total} tareas · ${pending} pendientes · ${completed} completadas`;
}

// ==========================================
// FILTROS
// ==========================================

filterTasks.addEventListener("change", function() {
    renderTasks();
});

// ==========================================
// SEGURIDAD BÁSICA
// Evita interpretar HTML introducido
// por el usuario como código.
// ==========================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}

// ==========================================
// INICIAR APLICACIÓN
// ==========================================

renderTasks();