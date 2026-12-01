
let taskInput = document.getElementById("input");

let addButton = document.getElementById("addbtn");
addButton.addEventListener("click", function() {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    let p = document.createElement("p");

    p.textContent = taskText;
    taskList.appendChild(p);
    taskInput.value = "";

});