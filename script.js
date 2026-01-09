// LAB 2 – Array Manipulation

// TASK 1: Array Basics
let shoppingList = [];

function addItem(item) {
  if (!item) return;
  if (!shoppingList.includes(item.toLowerCase())) {
    shoppingList.push(item.toLowerCase());
  }
  renderList();
}

function removeLastItem() {
  shoppingList.pop();
  renderList();
}

function displayList() {
  console.log(shoppingList);
}

// TASK 2: Filter & Search
function filterItems(searchTerm) {
  return shoppingList.filter(item =>
    item.includes(searchTerm.toLowerCase())
  );
}

// TASK 3: Render in Browser
const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const list = document.getElementById("list");

function renderList() {
  list.innerHTML = "";
  shoppingList.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  addItem(input.value);
  input.value = "";
});

removeBtn.addEventListener("click", removeLastItem);
