const todoForm = document.getElementById('todoForm');
const todoContainer = document.getElementById('todoContainer');
const todosItemControl = document.getElementById('todoItemControl');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');
const todoStatusControl = document.getElementById('todoStatusControl');

// Database

let todosArr = [];

if (localStorage.getItem('todosArr')) {
    todosArr = JSON.parse(localStorage.getItem('todosArr'));
}

// Save data

function saveData() {
    localStorage.setItem('todosArr', JSON.stringify(todosArr));
}

// Create functionality

function createList(arr) {

    let result = '';

    arr.forEach((ele) => {

        result += `
        <li class="list-group-item d-flex justify-content-between align-items-center">

            <div>
                <strong class="${ele.isCompleted ? 'completed' : 'not-completed'}">
                    ${ele.todoItem}
                </strong>

                <small class="badge ${ele.isCompleted ? 'badge-info' : 'badge-danger'}">
                    ${ele.isCompleted ? 'Completed' : 'Not Completed'}
                </small>
            </div>

            <div>
                <button class="btn btn-info" data-id="${ele.todoId}" onclick="onEdit(this)">Edit</button>

                <button class="btn btn-danger" data-id="${ele.todoId}" onclick="onRemove(this)">Remove</button>
            </div>

        </li>`;
    });

    todoContainer.innerHTML = result;
}

createList(todosArr);

// Add functionality

function onTodoAdd(eve) {

    eve.preventDefault();

    let todoObj = {
        todoItem: todosItemControl.value,
        todoId: crypto.randomUUID(),
        isCompleted: todoStatusControl.value === "true"
    };

    todosArr.push(todoObj);

    saveData();

    createList(todosArr);

    todoForm.reset();

    Swal.fire({
        title: 'New todo item created successfully!',
        timer: 3000,
        icon: 'success'
    });
}

// Edit functionality

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = todosArr.find(todo => {
        return todo.todoId === EDIT_ID;
    });

    todosItemControl.value = EDIT_OBJ.todoItem;

    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');

    todosItemControl.setAttribute('data-edit-id', EDIT_ID);
}

// Update functionality

function onTodoUpdate() {

    let UPDATE_ID = todosItemControl.getAttribute('data-edit-id');

    let UPDATED_OBJ = todosArr.find(todo => {
        return todo.todoId === UPDATE_ID;
    });

    UPDATED_OBJ.todoItem = todosItemControl.value;

    saveData();

    todoForm.reset();

    updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');

    todosItemControl.removeAttribute('data-edit-id');

    createList(todosArr);

    Swal.fire({
        title: 'Todo item updated successfully!',
        timer: 3000,
        icon: 'success'
    });
}

// Remove functionality

function onRemove(ele) {

    let getconfirm = confirm('Are you sure?');

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = todosArr.findIndex(todo => {
            return todo.todoId === REMOVE_ID;
        });

        todosArr.splice(removeIndex, 1);

        saveData();

        createList(todosArr);

        Swal.fire({
            title: 'Todo item removed successfully!',
            timer: 3000,
            icon: 'success'
        });
    }
}

todoForm.addEventListener('submit', onTodoAdd);

updateTodoBtn.addEventListener('click', onTodoUpdate);
