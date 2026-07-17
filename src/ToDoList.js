class ToDoList {
    constructor(name){
        this.name = name;
        this.listItems = [];
    }

    addItem(item){
        this.listItems.push(item);
    }

    sortItemsByDueDate(){
        this.listItems.sort((a, b)=>{
            let currentDate = new Date();
            return (currentDate - b._dueDate) - (currentDate - a._dueDate);
        });
    }
}

export {ToDoList};