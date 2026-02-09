let task = [];

function addtask() {
  let input = document.getElementById("taskInput");
  let tasktext = input.value;
  if (tasktext === "") return;
  task.push(tasktext);
  input.value = "";
  displaytasks();
}

function displaytasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  task.forEach(function (task, index) {
    let listItem = document.createElement("li");
    listItem.textContent = task;

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
      deletetask(index);
    };

    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });
}

function deletetask(index) {
  task.splice(index, 1);
  displaytasks();
}
