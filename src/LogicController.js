import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import {add} from "date-fns";

class LogicController {
    constructor(){
        this.toDoLists = [new ToDoList("default")];
        this.toDoLists[0].addItem(new ToDo("Example!", "An example of a future to do!", add(new Date(), {days: 3}), "Example notes!"))
    }

    addItemToList(item, index){
        this.toDoLists[index].addItem(item);
        this.toDoLists[index].sortItemsByDueDate();
    }

    createNewList(name){
        this.toDoLists.push(new ToDoList(name));
    }

}

export {LogicController};