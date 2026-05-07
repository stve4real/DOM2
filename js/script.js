//Define UI VARS
const form = document.querySelector('#task-form');
const taskList = document.querySelector('.collection');
const clearBtn = document.querySelector('.clear-tasks');
const  filter = document.querySelector('#filter')
const taskInput = document.querySelector('#task')

//load all event listeners // call a function
loadEventListeners();

// load all event listeners
function loadEventListeners(){

    //DOM task event
    document.addEventListener('DOMContentLoaded', getTasks);

    // add task form or event
    form.addEventListener('submit', addTask);

    // Remove Task listener
    taskList.addEventListener('click', removeTask);

    //Clear task-event
    clearBtn.addEventListener('click',clearTasks);

    //filter task event
    filter.addEventListener('keyup', filterTasks)

}
 //Get Tasks From LS
 function getTasks(){
     let task;
    if(localStorage.getItem('task') === null ) {
        tasks = [];
    }else{
        tasks = JSON.parse(localStorage.getItem('tasks'))
    }
    tasks.forEach(function(task){
    
        //CREATE LI ELEMENT
    const li = document.createElement('li')
     //add class
     li.className = 'collection-item';
      
     //create text node and append to li 
     li.appendChild(document.createTextNode(task));

     //create new link element
     const link = document.createElement('a');

     //add the classs
     link.className =   'delete-item secondary-content'

     //add icon html
     link.innerHTML = '<i class="bi bi-eraser-fill"></i>'  ;

     //Append the link to ul
     li.appendChild(link);

     // Append li to ul
     taskList.appendChild(li)

    })
    console.log(task);
 }


// Add task
function addTask(e){
     
    if(taskInput.value === '' ){
        alert('add a task');

    }

    //CREATE LI ELEMENT
    const li = document.createElement('li')
     //add class
     li.className = 'collection-item';
      
     //create text node and append to li 
     li.appendChild(document.createTextNode(taskInput.value))

     //create new link element
     const link = document.createElement('a');

     //add the classs
     link.className =   'delete-item secondary-content'

     //add icon html
     link.innerHTML = '<i class="bi bi-eraser-fill"></i>'  ;

     //Append the link to ul
     taskList.appendChild(link);

     // Append li to ul
     taskList.appendChild(li)

     //Store in Ls
    storeTaskInLocalStorage(taskInput.value);
     // clear imput
     taskInput.value = '';
     //console.log(li)
    e.preventDefault();
}


//store Task
function storeTaskInLocalStorage(task){
   // let task;
    if(localStorage.getItem('task') ===null ) {
        tasks = [];
    }else{
        tasks = JSON.parse(localStorage.getItem('tasks'))
    }
    tasks.push(task);

 localStorage.setItem('tasks', JSON.stringify(tasks));

}

//remove Task
function removeTask(e){
    if(e.target.parentElement.classList.contains('delect-item')){
       console.log(e.target);
       if(confirm('Are You Sure?'))
       e.target.parentElement.parentElement.remove();

       //Remove from Ls
     function  removeTaskFromLocalStorage(taskItem){ 
         let task;
    if(localStorage.getItem('task') ===null ) {
        tasks = [];
    }else{
        tasks = JSON.parse(localStorage.getItem('tasks'))
    }
    tasks.forEach(function(task,index){
 if(taskItem.textContent === task){
    tasks.splice(index, 1)
 }
    })
}
    }
}

//Remove from Local storage 
 function removeTaskFromLocalStorage(taskItem){
    console.log(taskItem);
 }
 
 

// clear Task
function clearTasks(){
    //taskList.innerHTML = '';

    //Amother way is to loop throught
    while(taskList.firstChild){
        taskList.removeChild(taskList.firstChild);
    }
    // Clear Task 
    clearTaskFromLocalStorage();

}
function clearTaskFromLocalStorage(){
    localStorage.clear();
}


//filter Tasks
function filterTasks(e){
    const text = e.target.value.toLowerCase();
    //console.log(text);
    // We Want To Take All The List Items
    document.querySelectorAll('.collection-item').forEach
     (function(task){
        const item = task.firstChild.textContent;
        if(item.toLowerCase().indexOf(text) != -1){
            task.style.display = 'block';
        }else{
            task.style.display = 'none';
        }
     })
}