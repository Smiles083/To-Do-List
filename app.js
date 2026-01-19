const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const taskName = taskInput.value.trim();
  const category = categoryInput.value;

  if (!taskName || !category) {
    alert("Please fill in both task name and category!");
    return;
  }

  const li = document.createElement("li");
  li.className =
    "flex justify-between items-center bg-white p-3 rounded-md shadow-sm";

  const infoDiv = document.createElement("div");
  infoDiv.innerHTML = `
    <p class="font-semibold">${taskName}</p>
    <p class="text-sm text-gray-500">Category: ${category}</p>
  `;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className =
    "bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm";

  delBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(infoDiv);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = "";
  categoryInput.value = "";
});
