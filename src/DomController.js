class DomController{
    sidebar = document.querySelector("#sidebar");
    body = document.querySelector("#body");
    sideBarTitle = document.createElement("h1");

    constructor (){
        this.sideBarTitle.textContent = "Lists";
        this.sidebar.appendChild(this.sideBarTitle);
    }

    updateLists(listsArray) {
        this.sidebar.replaceChildren();
        this.sidebar.appendChild(this.sideBarTitle);
        for(const item of listsArray){
            let btn = document.createElement("button");
            btn.dataset.id = item.ID;
            btn.textContent = item.name;
            this.sidebar.appendChild(btn);
        }
    }

    updateToDos(ToDoList){
        this.body.replaceChildren();
        let listTitle = document.createElement("h1");
        listTitle.textContent = ToDoList.name;
        this.body.appendChild(listTitle);
        for(let item of ToDoList.listItems){
            let div = document.createElement("div");
            let title = document.createElement("h2");
            let dueDate = document.createElement("p");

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
    }
}

export {DomController};