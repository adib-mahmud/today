const STORAGE_KEY = "tasks";

let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    tasks = Array.isArray(savedTasks) ? savedTasks : [];
} catch (error) {
    tasks = [];
}

const list = document.getElementById("list");
const sub = document.getElementById("sub");
const empty = document.getElementById("empty");
const input = document.getElementById("inp");
const form = document.getElementById("taskForm");

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.done) li.classList.add("done");

        const checkbox = document.createElement("button");
        checkbox.type = "button";
        checkbox.className = "box";
        checkbox.setAttribute("aria-label", task.done ? "Mark task incomplete" : "Mark task complete");
        checkbox.setAttribute("aria-pressed", String(Boolean(task.done)));
        checkbox.addEventListener("click", () => toggle(index));

        const text = document.createElement("span");
        text.className = "text";
        text.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "del";
        deleteButton.textContent = "×";
        deleteButton.setAttribute("aria-label", `Delete ${task.text}`);
        deleteButton.addEventListener("click", () => removeTask(index));

        li.append(checkbox, text, deleteButton);
        list.appendChild(li);
    });

    const done = tasks.filter(task => task.done).length;
    sub.textContent = tasks.length
        ? `${done} of ${tasks.length} done`
        : "Start adding your tasks below.";

    empty.style.display = tasks.length ? "none" : "block";
    save();
}

function add() {
    const value = input.value.trim();
    if (!value) {
        input.focus();
        return;
    }

    tasks.unshift({ text: value, done: false });
    input.value = "";
    render();
    input.focus();
}

function toggle(index) {
    if (!tasks[index]) return;
    tasks[index].done = !tasks[index].done;
    render();
}

function removeTask(index) {
    tasks.splice(index, 1);
    render();
}

form.addEventListener("submit", event => {
    event.preventDefault();
    add();
});

render();
