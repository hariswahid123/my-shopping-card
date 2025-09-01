
let addBtn = document.getElementById("addBtn")
let userInput = document.getElementById("user-input");
let message = document.getElementById("message");
let ulEl = document.childNodes[1].childNodes[2].childNodes[11];

function add () {
    if (userInput.value === "") {
        message.innerHTML = "input field empty!"
        message.style.color = "red" 
    } else {
        let li = document.createElement("li");
        let userTextNode = document.createTextNode(userInput.value);

        let deleteButton = document.createElement("button");
        let deleteButtonTextNode = document.createTextNode("Delete");
        deleteButton.setAttribute("onClick", "removeItem(this)");
        deleteButton.classList.add("delete-btn");

        let editButton = document.createElement("button");
        let editButtonTextNode = document.createTextNode("Edit");
        editButton.setAttribute("onClick", "editItem(this)");
        editButton.classList.add("edit-btn");

        deleteButton.appendChild(deleteButtonTextNode);
        editButton.appendChild(editButtonTextNode);


        li.appendChild(userTextNode);
        li.appendChild(deleteButton)
        li.appendChild(editButton)
        ulEl.appendChild(li);
        
        
        userInput.value = "";
    }
}

function removeItem (targetEl) {
    let li = targetEl.parentNode;
    let ul = targetEl.parentNode.parentNode;
    ul.removeChild(li);
}

function editItem(targetEl) {
    let li = targetEl.parentNode;
    let oldText = li.firstChild.nodeValue;

    userInput.value = oldText;       
    addBtn.innerText = "Update";  
    
    addBtn.onclick = function () {
        
        li.firstChild.nodeValue = userInput.value;
            userInput.value = "";
            addBtn.innerText = "Add";  
            addBtn.onclick = add;

    };
}

  















