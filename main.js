const user = document.querySelectorAll("input")[0];
const phone = document.querySelectorAll("input")[1];
const group = document.querySelectorAll("input")[2]; // 🆕 Grop

const addbtn = document.querySelector(".btn");
const editBtn = document.querySelector(".btn_1");
const tabelbody = document.querySelector("tbody");
const jami = document.querySelector(".badge");

addbtn.style.display = "block";
editBtn.style.display = "none";

let users = [];
let editId = null;

function renderUser() {
  let html = "";

  users.forEach((item, index) => {
    html += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.username}</td>
        <td>${item.number}</td>
        <td>${item.group}</td> <!-- 🆕 Grop chiqadi -->
        <td>
          <button onclick="editUser(${item.id})">✏️</button>
          <button onclick="deleteUser(${item.id})">🗑</button>
        </td>
      </tr>
    `;
  });

  tabelbody.innerHTML = html;
  jami.textContent = `Jami: ${users.length}`;
}

function clearForm() {
  user.value = "";
  phone.value = "";
  group.value = ""; // 🆕
}

function addUser() {
  if (
    user.value.trim() === "" ||
    phone.value.trim() === "" ||
    group.value.trim() === ""
  ) {
    alert("Ro'yxatni to'liq to'ldiring!");
    return;
  }

  const newUser = {
    id: Date.now(),
    username: user.value,
    number: phone.value,
    group: group.value, // 🆕
  };

  users.push(newUser);
  renderUser();
  clearForm();
}

addbtn.addEventListener("click", addUser);

function deleteUser(id) {
  users = users.filter((item) => item.id !== id);
  renderUser();
}

function editUser(id) {
  const found = users.find((item) => item.id === id);

  user.value = found.username;
  phone.value = found.number;
  group.value = found.group;

  editId = id;

  editBtn.style.display = "inline-block";
  addbtn.style.display = "none";
}

function saveEdit() {
  users = users.map((item) => {
    if (item.id === editId) {
      return {
        ...item,
        username: user.value,
        number: phone.value,
        group: group.value, 
      };
    }
    return item;
  });

  renderUser();
  clearForm();

  editBtn.style.display = "none";
  addbtn.style.display = "inline-block";
}

editBtn.addEventListener("click", saveEdit);
