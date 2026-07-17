import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import {add} from "date-fns";
import { DomController } from "./DomController.js";

class LogicController {
    sidebar = document.querySelector("#sidebar");

    constructor(){
        this.domController = new DomController();
        this.toDoLists = [new ToDoList("My todo list!")];
        this.toDoLists[0].addItem(new ToDo("Example!", "An example of a future to do!", add(new Date(), {days: 3}), "Example notes!"));
        this.sidebar.addEventListener('click',(e)=>{
            if (e.target.tagName === "BUTTON"){
                let clickedListIndex = this.getListIndex(e.target.dataset.id);
                this.domController.updateToDos(this.toDoLists[clickedListIndex])
            }
        });
    }

    addItemToList(item, index){
        this.toDoLists[index].addItem(item);
        this.toDoLists[index].sortItemsByDueDate();
        this.domController.updateToDos(this.toDoLists[index]);
    }

    deleteItemFromList(itemID, listID){
        let listIndex = this.toDoLists.findIndex((item) => item.ID === listID);
        let itemIndex = this.toDoLists[listIndex].listItems.findIndex(item => item.ID === itemID);
        this.toDoLists[listIndex].listItems.splice(itemIndex, 1);
        this.domController.updateToDos(this.toDoLists[listIndex]);
    }

    createNewList(name){
        this.toDoLists.push(new ToDoList(name));
        this.domController.updateLists(this.toDoLists);
    }

    deleteList(listID){
        let listIndex = this.toDoLists.findIndex(item => item.ID === listID);
        this.toDoLists.splice(listIndex, 1);
        this.domController.updateLists(this.toDoLists);
    }

    getListIndex(listID){
        return this.toDoLists.findIndex(item => item.ID === listID);
    }
}

export {LogicController};