class ToDoList {
    constructor(name){
        this.name = name;
        this.listItems = [];
        this.ID = crypto.randomUUID();
    }

    addItem(item){
        this.listItems.push(item);
        return item;
    }

    sortItemsByDueDate(){
        this.listItems.sort((a, b)=>{
            let currentDate = new Date();
            return (currentDate - b._dueDate) - (currentDate - a._dueDate);
        });
    }

    getItemIndex(itemID){
        return this.listItems.findIndex((item)=>item.ID === itemID);
    }
}

export {ToDoList};