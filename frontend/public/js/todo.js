let container = document.querySelector('.container');
let todoApp = document.querySelector('.todo-app');
let inpTask = document.getElementById('task');
let taskButton = document.getElementById('add-task-btn');
let tasklist = document.getElementById('task-list');



async function fetchtodos(){
    const response = await fetch("/todos",{
        credentials:"include"
    });
    const todos = await response.json();
    tasklist.innerHTML = "";

    todos.forEach(todo => {
        let taskDiv = document.createElement("div");
        taskDiv.classList.add("task");
        
        let para = document.createElement("p");
        para.textContent = todo.todos;
        taskDiv.appendChild(para);

        let remove = document.createElement("button");
        remove.classList.add("remove_button");
        remove.textContent = "❌";
        remove.type = "button";
        remove.dataset.id = todo._id;
        
        taskDiv.appendChild(remove);
        tasklist.appendChild(taskDiv);

        remove.addEventListener("click" , async function(){
            const id = this.dataset.id;
            const response = await fetch(`/todos/delete/${id}`,{
                method:"DELETE",
                credentials:"include"
            });
            if(response.ok){
                this.parentElement.remove();
            }
        });
    });
}
fetchtodos();
taskButton.addEventListener("click",async function(e){
    e.preventDefault();
    const taskValue = inpTask.value;
    console.log("the task input is => ",taskValue);
    if(!taskValue.trim()) return;
    inpTask.value="";
    const response = await fetch("/todos/create",{
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ todos: taskValue }),
        
    });
    let data = await response.json();
    fetchtodos();
})
