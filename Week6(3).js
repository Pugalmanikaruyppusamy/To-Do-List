function addItem() {
    
    let input = document.getElementById("todoInput");
    let inputValue = input.value.trim();

    if (inputValue === "") {
        alert("Please type in a task before adding.");
        return;
    }

    let list = document.getElementById("todoList");

 
    let newItem = document.createElement("li");

  
    newItem.textContent = inputValue;

   
    list.appendChild(newItem);

    
    input.value = "";
}