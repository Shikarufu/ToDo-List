const add = document.getElementById("add"),
  task = document.getElementById("task"),
  taskInput = document.getElementById("taskInput"),
  taskModal = document.getElementById("taskModal"),
  update = document.getElementById("update"),
  closeModal = document.getElementById("closeModal"),
  msgModal = document.getElementById("msgModal"),
  msg = document.getElementById("msg"),
  okBtn = document.getElementById("okBtn"),
  clear=document.getElementById("clear");

function loadTasks() {
  fetch(`http://localhost:8082/api/task/allTasks`)
    .then(async (r) => {
      return r.json().then((data) => ({ ok: r.ok, data }));
    })
    .then(({ ok, data }) => {
      if (!ok) {
        console.log(data.msg);
        return [];
      }
      return data;
    })
    .then((d) => {
      const container = document.getElementById("taskContainer");
      const row = Array.isArray(d) ? d : [];
      container.innerHTML = row
        .map(
          (item) => `
      <tr>
        <td>${item.id}</td>
        <td>${item.todo}</td>
        <td>
          <div class="btn">
            <button id="editBtn" onclick="editBtn(${item.id})" >Edit</button>
            <button id="deleteBtn" onclick="deleteBtn(${item.id})">Delete</button>
          </div>
        </td>
      </tr>
      `,
        )
        .join("");
    });
}

function loadTask() {
  task.innerHTML = `
    <div class="content">
      <table class="task-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Task</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody id="taskContainer">
          
        </tbody>
      </table>
    </div>
  `;

  loadTasks();
}
let currentId = null;
function editBtn(id) {
  fetch(`http://localhost:8082/api/task/${id}`)
    .then((r) => r.json())
    .then((d) => {
      currentId = d.id;
      taskInputUpdate.value = d.todo;
      taskModal.classList.add("show");
      // console.log(currentId);
    });
}

update.addEventListener("click", () => {
  const updateTask = {
    todo: taskInputUpdate.value,
  };

  fetch(`http://localhost:8082/api/task/${currentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateTask),
  })
  .then(async (r) => {
    return r.json().then((data) => ({ ok: r.ok, data }));
  })
  .then(({ ok, data }) => {
    if (ok) {
      msgModal.classList.add("shows");
      msg.textContent = data.msg;
      loadTasks();
    }
  });
  taskModal.classList.remove("show");
});

closeModal.addEventListener("click", () => {
  taskModal.classList.remove("show");
});

function deleteBtn(id) {
  fetch(`http://localhost:8082/api/task/${id}`, {
    method: "DELETE",
  })
    .then(async (r) => {
      return r.json().then((data) => ({ ok: r.ok, data }));
    })
    .then(({ ok, data }) => {
      if (ok) {
        msgModal.classList.add("shows");
        msg.textContent = data.msg;
        loadTasks();
      }
    });
}

add.addEventListener("click", () => {
  const addTask = {
    todo: taskInput.value,
  };
  fetch(`http://localhost:8082/api/task/createTask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(addTask),
  })
    .then(async (r) => {
      const data = await r.json();
      return { ok: r.ok, data };
    })
    .then(({ ok, data }) => {
      if (ok) {
        taskInput.value="";
        loadTask();
      }
      if (!ok) {
        msgModal.classList.add("shows");
        msg.textContent = data.msg;
      }
    });
});

okBtn.addEventListener("click", () => {
  msgModal.classList.remove("shows");
});


clear.addEventListener("click",()=>{
  taskInput.value="";
});

loadTask();
