const form = document.querySelector('form');
const todoInput = document.getElementById('todo');
const display = document.getElementById('display');
let tasksTodo;



// Add Function
const addTodo = (event) => {
    event.preventDefault();
    const todo = todoInput.value.trim();


    if (todo) {  // Don't add empty tasks
        getTasks()
        tasksTodo.push({task: todo, done: false})
        addToLocalStorage();
        todoInput.value = ''
        displayTasks() 
    }
}


// Delete Function
const deleteTask = (index) => {
    getTasks();
    tasksTodo.splice(index,1);
    addToLocalStorage();
    displayTasks()
}

// Edit Function
const editTask = (index) => {

    getTasks();
    const taskObj = tasksTodo[index];

    const newTask = prompt('Edit Task', `${taskObj.task}`)

    if(newTask !== ''){
        taskObj.task = newTask;
    }

    addToLocalStorage();
    displayTasks()   
}

// Mark Done Function
const markDone = (index) => {
    getTasks();
    const taskObj = tasksTodo[index];

    if(taskObj.done === true){
        taskObj.done = false;
    }else{
        taskObj.done = true;
    }

    addToLocalStorage();
    displayTasks()
}


// Frequently used function

const getTasks = () => {
    if(!localStorage.tasksTodo){
        tasksTodo = [];
    }else{
        tasksTodo = JSON.parse(localStorage.getItem('tasksTodo'))
    } 
}

const addToLocalStorage = () => {
    localStorage.setItem('tasksTodo', JSON.stringify(tasksTodo));
}


// Display tasks function
const displayTasks = () => {
    display.innerHTML = '';  // Use innerHTML to clear all content

    // update the local storage
    // localStorage.setItem('tasksTodo', JSON.stringify(tasksTodo))
    
    getTasks();

    tasksTodo.forEach((item, index) => {
        const taskDiv = document.createElement('div');
        const todo = document.createElement('p');
        const editBtn = document.createElement('button');
        const  deleteBtn = document.createElement('button');
        const doneBtn = document.createElement('button');

        todo.innerText = item.task;
        editBtn.innerText = 'Edit';
        deleteBtn.innerText = 'Delete';

        if(item.done === true){
            doneBtn.innerText = 'Done'
            todo.classList.add('strikethrough')
        }else if(item.done === false){
            doneBtn.innerText = 'Mark Done'
            todo.classList.remove('strikethrough')
        }

        // Adding css classes to the buttons
        editBtn.className = 'btn edit';
        deleteBtn.className = 'btn delete'
        doneBtn.className = 'btn mark-done'


        // Event Listeners
        editBtn.addEventListener('click', () => {editTask(index); }); 
        deleteBtn.addEventListener('click', () => {deleteTask(index); }); 
        doneBtn.addEventListener('click', () => {markDone(index); }); 

        // placing the task and the buttons inside the task-div
        taskDiv.className = 'task-div'

        taskDiv.appendChild(todo);
        taskDiv.appendChild(editBtn);
        taskDiv.appendChild(deleteBtn);
        taskDiv.appendChild(doneBtn);

        // placing the task-div inside the display element
        display.appendChild(taskDiv)


    })
}

displayTasks()








