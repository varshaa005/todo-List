const todoList = [{
  name: 'make dinner',
  dueDate: '2022-12-22'
}, {
  name: 'wash dishes',
  dueDate: '2022-12-22'
}];

renderTodoList()


function renderTodoList(){
let todoListHTML = '';

for(let i=0; i < todoList.length; i++){
    const todoObject = todoList[i];
    //const name = todoObject.name;
    // const { name } = todoObject; shortcut to above line
    //const dueDate = todoObject.dueDate;
    const { name, dueDate } = todoObject; //shortcut to use objects
    const html = `
    <div> ${name} </div> 
    <div>${dueDate}</div>
        <button onclick="
          todoList.splice(${i}, 1);
          renderTodoList();
        "class="delete-todo-button">Delete</button> 
    `; //generating html in js
    todoListHTML += html;
}

document.querySelector('.js-todo-list')
  .innerHTML = todoListHTML;
}

function addTodo(){
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;
  
  const dateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dateInputElement.value;
  
  todoList.push({
    //name: name,
    //dueDate: dueDate
    name,      //shortcut if property and variable name are same
    dueDate    //shorthand property syntax
  });

  inputElement.value = ''; //to empty the txt box after adding something and clicking the button

  renderTodoList();
}