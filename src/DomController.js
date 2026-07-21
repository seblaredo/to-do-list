class DomController{
    sidebar = document.querySelector("#sidebar");
    body = document.querySelector("#body");
    sideBarTitle = document.createElement("h1");
    toDoBigDisplay = document.querySelector("#item");
    newListDisplay = document.querySelector("#newList");

    constructor (){
        this.sideBarTitle.textContent = "Lists";
        this.sidebar.appendChild(this.sideBarTitle);
    }

    updateLists(listsArray) {
        this.sidebar.replaceChildren();
        this.sidebar.appendChild(this.sideBarTitle);
        let div = document.createElement("div");
        div.classList.add("list");
        for(const item of listsArray){
            let btn = document.createElement("button");
            let delBtn = document.createElement("button");
            btn.dataset.id = item.ID;
            btn.textContent = item.name;
            delBtn.dataset.id = item.ID;
            delBtn.textContent = "Del";
            delBtn.id = "delete";
            div.appendChild(btn);
            div.appendChild(delBtn);
        }
        this.sidebar.appendChild(div);
        const btnNewTodo = document.createElement("button");
        btnNewTodo.id = "new";
        btnNewTodo.textContent = "New Todo List";
        this.sidebar.appendChild(btnNewTodo);
    }

    updateToDos(ToDoList){
        this.body.replaceChildren();
        let listTitle = document.createElement("h1");
        listTitle.textContent = ToDoList.name;
        this.body.appendChild(listTitle);
        for(let item of ToDoList.listItems){
            let div = document.createElement("button");
            div.dataset.id = item.ID;
            if (item.complete === true){div.classList.add("complete")};
            let title = document.createElement("span");
            title.classList.add("heading-style");
            let dueDate = document.createElement("span");
            dueDate.classList.add("paragraph-style");

            title.textContent = item.title;
            if (item.deadlinePassed()){
                dueDate.textContent = `Overdue by ${item.timeToDueDate()}`
            } else {
                dueDate.textContent = `Due in ${item.timeToDueDate()}`;  
            }
            
            div.appendChild(title);
            div.appendChild(dueDate);
            this.body.appendChild(div);
        }
        let newToDo = document.createElement("button");
        newToDo.id = "newToDo";
        newToDo.textContent = "New to do!";
        this.body.appendChild(newToDo);
    }

    displayItem(item) {
        this.toDoBigDisplay.replaceChildren();
        this.toDoBigDisplay.classList.remove("hidden");
        let div = document.createElement("div");
        div.className = "";
        div.classList.add("complete");
        if (item.complete){
            div.classList.add("yes")
        } 
        let btnExit = document.createElement("button");
        btnExit.textContent = "X";
        btnExit.id = "exit";

        let title = document.createElement("h2");
        title.textContent = item.title;
        let desc = document.createElement("p");
        desc.textContent = item.description;
        let dueDate = document.createElement("p");
        dueDate.textContent = `Due Date: ${item._dueDate.toLocaleString(undefined, {
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}`;
        let complete = document.createElement("p");
        complete.textContent = "Complete: ";
        complete.classList.add("check");
        let noteTitle = document.createElement("p");
        noteTitle.textContent = "Notes:";
        let noteContent = document.createElement("p");
        noteContent.textContent = item.notes;
        let buttonsDiv = document.createElement("div");
        let btnDelete = document.createElement("button");
        btnDelete.textContent = "Delete item";
        btnDelete.id = "delete";
        btnDelete.dataset.id = item.ID;
        let btnComplete = document.createElement("button");
        btnComplete.textContent = "Mark as complete";
        btnComplete.id = "complete";
        btnComplete.dataset.id = item.ID;
        buttonsDiv.appendChild(btnDelete);
        buttonsDiv.appendChild(btnComplete);
        div.appendChild(title);
        div.appendChild(desc);
        div.appendChild(dueDate);
        div.appendChild(complete);
        div.appendChild(noteTitle);
        div.appendChild(noteContent);
        div.appendChild(buttonsDiv);
        this.toDoBigDisplay.appendChild(div);
        this.toDoBigDisplay.appendChild(btnExit);
    }

    hideItem(){
        this.toDoBigDisplay.classList.add("hidden");
    }

    displayNewListForm(){
        this.newListDisplay.replaceChildren();
        let div = this.newListDisplay;
        div.classList.remove("hidden");
        let form = document.createElement("form");
        let label = document.createElement("label");
        label.htmlFor = "list";
        label.textContent = "List name?";
        let input = document.createElement("input");
        input.type = "text";
        input.id = "list";
        input.name = "list";
        let btn = document.createElement("button");
        btn.textContent = "Submit!";
        btn.type = "button";
        form.appendChild(label);
        form.appendChild(input);
        form.appendChild(btn);
        div.appendChild(form);

    }

    hideListForm(){
        this.newListDisplay.classList.add("hidden");
    }

    displayNewToDo(){
        this.newListDisplay.replaceChildren();
        let form = document.createElement("form");
        let labelTitle = document.createElement("label");
        labelTitle.htmlFor = "title";
        labelTitle.textContent = "Title:";
        form.appendChild(labelTitle);
        let inputTitle = document.createElement("input");
        inputTitle.type = "text";
        inputTitle.id = "title";
        inputTitle.name = "title";
        form.appendChild(inputTitle);
        let labelDesc = document.createElement("label");
        labelDesc.htmlFor = "description";
        labelDesc.textContent = "Description:";
        form.appendChild(labelDesc);
        let inputDesc = document.createElement("input");
        inputDesc.type = "text";
        inputDesc.id = "description";
        inputDesc.name = "description";
        form.appendChild(inputDesc);
        let labelDueDate = document.createElement("label");
        labelDueDate.htmlFor="dueDate";
        labelDueDate.textContent = "Due date:";
        form.appendChild(labelDueDate);
        let inputDueDate = document.createElement("input");
        inputDueDate.type = "datetime-local";
        inputDueDate.id = "dueDate";
        inputDueDate.name = "dueDate";
        form.appendChild(inputDueDate);
        let labelNotes = document.createElement("label");
        labelNotes.htmlFor = "notes";
        labelNotes.textContent = "Notes:";
        form.appendChild(labelNotes);
        let inputNotes = document.createElement("textarea");
        inputNotes.id = "notes";
        inputNotes.name = "notes";
        inputNotes.rows = "6";
        form.appendChild(inputNotes);
        let btnSubmit = document.createElement("button");
        btnSubmit.type = "button";
        btnSubmit.textContent = "Create!";
        btnSubmit.id = "new";
        form.appendChild(btnSubmit);
        this.newListDisplay.appendChild(form);
        this.newListDisplay.classList.remove("hidden");
    }
}

export {DomController};