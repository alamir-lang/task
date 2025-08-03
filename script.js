function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("الرجاء إدخال مهمة!");
    return;
  }

  const taskList = document.getElementById("taskList");

  // إنشاء عنصر المهمة
  const taskBox = document.createElement("div");
  taskBox.className = "task";
  taskBox.innerHTML = `
    <span>${taskText}</span>
    <button class="edit"><i class="fa-solid fa-pen-to-square"></i></button>
    <button class="delete"><i class="fa-solid fa-trash"></i></button>
  `;

  taskList.appendChild(taskBox);

  // تفريغ الحقل بعد الإضافة
  input.value = "";

  // زر الحذف
  taskBox.querySelector(".delete").onclick = function () {
    taskBox.remove();
  };

  // زر التعديل
  taskBox.querySelector(".edit").onclick = function () {
    const newTask = prompt("Edit your task:", taskText);
    if (newTask !== null && newTask.trim() !== "") {
      taskBox.querySelector("span").textContent = newTask;
    }
  };
}