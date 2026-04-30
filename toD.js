const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const taskCount = document.getElementById("taskCount");
const fetchDataBtn = document.getElementById("fetchDataBtn");


//Getting tasks from Storage
function getTasks(){
    let data = localStorage.getItem("tasks");
    return data ? JSON.parse(data) : [];  //parse for retrieving data
}
//Saving Tasks
function saveTasks(tasks){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// CRUD - Create, Read, Update, Delete

// Create a new Task, add new task
addBtn.addEventListener("click", () =>{
    let tasks = getTasks();
    let text = input.value.trim();

    if (text === "")return alert("Please add a Task"); //if the input is empty, do not do anything

    let newTask = {
    id: Date.now(),
    text: text 
    //This is the actual task
};
tasks.push(newTask); //add new task to array 
saveTasks(tasks);
input.value = "";
displayTasks();

})

//Displaying Tasks
function displayTasks(){
    let tasks = getTasks();
    list.innerHTML = "" //clear list before re-drawing
    tasks.forEach(task => {
        let li = document.createElement("li");
        li.innerHTML = `
        ${task.text}
        <div>
        <button class="editBtn" data-id="${task.id}">Edit</button>
        <button class="deleteBtn" data-id="${task.id}">Delete</button>
        </div>
        `;
        
        list.appendChild(li);
        
    });
    updateCount();
    
}


//Delete +Edit
list.addEventListener("click", (e) => {
    let tasks = getTasks();
    let id = Number(e.target.dataset.id);

    //delete
    if (e.target.classList.contains("deleteBtn")){
        let newTasks = tasks.filter(task => task.id !==id); //keeps all tasks except for the on clicked
        saveTasks(newTasks);
        displayTasks();
    }
    //edit
    if(e.target.classList.contains("editBtn")){
        let newText = prompt("Edit task: ");
        if (newText ==="")return alert("Cannot Enter Empty task");
        let updatedTasks = tasks.map(task => {
            //loop through tasks
            if(task.id === id){
                return{ ...task, text:newText}; //update omnlly the matched task
            }
            return task;
            //keep others unchanged (if its not the clicked task, leave it as it is)
        });
        saveTasks(updatedTasks);
        displayTasks();
    }
})
//Count Tasks
function updateCount(){
    let tasks = getTasks();
    taskCount.textContent = tasks.length;

}

//Clear All
clearBtn.addEventListener("click", () => {
    localStorage.removeItem("tasks");
    displayTasks();
})

//Loading tasks when page opens
document.addEventListener("DOMContentLoaded", () => {
    displayTasks();
})
fetchDataBtn.addEventListener("click", () =>{
    console.log("fetch clicked");

    fetch('https://jsonplaceholder.typicode.com/todos?_limit=4')
      .then(response => response.json())
      .then(todos => {
        console.log(todos);
        let tasks = getTasks();
        todos.forEach(todo => {
            
            tasks.push({
                id: Date.now() + Math.random(),
                text: todo.title

            })
        })
        saveTasks(tasks);
        displayTasks();
      })
})

// addBtn.addEventListener("click", function(){
//     const  newTask = input.value.trim();

//     if(newTask ===""){
//         alert("Please enter a task");
//         return;
//     }

//     //Creating the lists using createElement, what goes in the list is the new added task
//     const li = document.createElement("li");
//     li.textContent = newTask;
//     list.appendChild(li);
    
//     //Edit Button
//     const editBtn = document.createElement("button");
//     editBtn.textContent = "Edit";
//     li.appendChild(editBtn);
//     editBtn.addEventListener("click", function(){
//         const updatedTask = prompt("Enter the updated Task", li.innerText);
//         if(updatedTask !==null && updatedTask.trim() !== ""){
//             li.textContent = updatedTask.trim();
//             li.appendChild(editBtn);
//         }

//     })
//    //Delete Button
//    const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";
//     li.appendChild(deleteBtn);
//     deleteBtn.addEventListener("click", function(){
//         li.remove();
//     })
    

//     // Clearing the input when the button is clicked
//     input.value = "";
// })
//Read - Display tasks (Already reading)

//Edit - Update a task