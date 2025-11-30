let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    let taskText = taskInput.value.trim();
    if (taskText === "") return;

    let li = document.createElement("li");
    li.innerText = taskText;

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    completeBtn.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
    });

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
});
