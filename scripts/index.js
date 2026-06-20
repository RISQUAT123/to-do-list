// Select DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

//function to add a task
function addTask() {
    const taskValue = taskInput.value.trim();

    if (taskValue === "") {
//creating the modal for empty input
        const modal = document.createElement("div");
        modal.textContent = "Please enter a task.";
        modal.addEventListener("click", () => {
            modal.alert();
        });
        document.body.appendChild(modal);
        modal.style.cssText = 'background-color: #c82333; color: white; font-size: 20px; display: block; position: fixed; padding: 10px;';
        setTimeout(() => {
        modal.style.display = "none";}, 3000);
        return;
    }

    // Create a new list item
       const li = document.createElement("li");
         // Add task text
       li.textContent = taskValue;

// Create a delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";

      //creating the delete modal
        deleteBtn.addEventListener("click", (event) => {    
        event.stopPropagation();
        const deleteModal = document.createElement("div");
        deleteModal.textContent = "Are you sure you want to delete this task?";
        deleteModal.style.cssText = 'background-color: white; color: black; font-size: 20px; display: block; position: fixed; padding: 30px;';
       
        //creating the yes button
        const yesBtn = document.createElement("button");
        yesBtn.textContent = "Yes";
        deleteModal.appendChild(yesBtn);
        yesBtn.addEventListener('click', () => {
            event.stopPropagation();
        deleteModal.textContent = "Deleted Successfully!"; 
        li.remove();        
        setTimeout(() => {
            deleteModal.style.display = "none";
            deleteModal.remove();
        }, 3000);
        }); 
        //creating the cancel button
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        deleteModal.appendChild(cancelBtn);
        cancelBtn.addEventListener('click', () => {
            event.stopPropagation();
        deleteModal.style.display = "none";
        });
       
        document.body.appendChild(deleteModal);
 
    });

//creating an edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        li.appendChild(editBtn);
//creating the Edit Modal
        editBtn.addEventListener("click", (event) => {    
        event.stopPropagation();
        const editModal = document.createElement("div");
        editModal.textContent = "Are you sure you want to edit this task?";
        editModal.style.cssText = 'background-color: silver; color: black; font-size: 20px; display: block; position: fixed; padding: 30px;';
       
   //creating the yesEdit button
        const yesEditBtn = document.createElement("button");
        yesEditBtn.textContent = "Yes";
        editModal.appendChild(yesEditBtn);
        yesEditBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            editModal.style.display = "block";
//adding input field to the modal for editing
            const currentTaskText = li.firstChild ? li.firstChild.textContent : "";
            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = currentTaskText;
            editInput.style.cssText = "display: block; margin-bottom: 10px; width: 100%;";
            editModal.appendChild(editInput);
//adding save button tot he modal
            const saveBtn = document.createElement("button");
            saveBtn.textContent = "Save";
            saveBtn.addEventListener("click", (saveEvent) => {
                saveEvent.stopPropagation();
                const newTask = editInput.value.trim();
                if (newTask !== "") {
                    li.firstChild.textContent = newTask;
                }
                editModal.textContent = "Edited Successfully!";         
                setTimeout(() => {
                editModal.style.display = "block";
                editModal.remove();
                }, 3000);
            });
            editModal.appendChild(saveBtn);
        }); 
//creating the noEdit button
        const noEditBtn = document.createElement("button");
        noEditBtn.textContent = "No";
        editModal.appendChild(noEditBtn);
        noEditBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            editModal.remove();
        });

    document.body.appendChild(editModal);
   
});

        // Mark task as completed on click
       
       li.addEventListener("click", () => {
       li.classList.toggle("completed");
        const taskCompletedModal = document.createElement("div");
        taskCompletedModal.textContent = "Task completed!";
        taskCompletedModal.style.cssText = 'background-color: #28a745; color: white; font-size: 20px; display: block; position: fixed; padding: 10px;';
        document.body.appendChild(taskCompletedModal);
        setTimeout(() => {
            taskCompletedModal.style.display = "none";
        }, 3000);
    });

 // Append delete button to list item
      li.appendChild(deleteBtn);
// Add the list item to the task list
      taskList.appendChild(li);
// Clear the input field
      taskInput.value = "";
   
};
// Event listener for Add Task button
addTaskBtn.addEventListener("click", addTask);

