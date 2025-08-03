let todoList = [
  {
    item: 'Complete Module 1',
    date: '4/10/2025'
  },
  {
    item: 'Go to College',
    date: '4/10/2025'
  }
];

displayItems();

function addTodo() {
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;
  todoList.push(
    {
        item: todoItem, 
        date: todoDate
    }
);
  inputElement.value = '';
  dateElement.value = '';
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector('.todo-container');
  let newHtml = '';
  for (let i = 0; i < todoList.length; i++) {
    let {item, date} = todoList[i];
    newHtml += `
      <span>${item}</span>
      <span>${date}</span>
      <button class='btn-delete' onclick="todoList.splice(${i}, 1);
      displayItems();">Delete</button>
    `;
  }
  containerElement.innerHTML = newHtml;
}

