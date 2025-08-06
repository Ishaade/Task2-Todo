// script.js

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;
  li.appendChild(span);

  const actions = document.createElement("div");
  actions.className = "task-buttons";

  const completeBtn = document.createElement("button");
  completeBtn.innerHTML = "✔️";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed"); // ✅ 5. Mark as complete
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "🗑️";
  deleteBtn.addEventListener("click", () => {
    li.remove(); // ✅ 6. Delete task
  });

  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);
  li.appendChild(actions);

  document.getElementById("taskList").appendChild(li); // ✅ 4. Append new task
  input.value = ""; // Clear input
}
