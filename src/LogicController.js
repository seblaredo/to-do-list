import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import {add} from "date-fns";
import { DomController } from "./DomController.js";

class LogicController {
    sidebar = document.querySelector("#sidebar");
    body = document.querySelector("#body");
    itemDisplay = document.querySelector("#item");
    currentListIndex = 1;

    constructor(){
        this.domController = new DomController();
        this.toDoLists = [new ToDoList("My todo list!")];
        this.toDoLists[0].addItem(new ToDo("Example!", "An example of a future to do!", add(new Date(), {days: 3}), "Example notes!"));
        this.sidebar.addEventListener('click',(e)=>{
            if (e.target.tagName === "BUTTON"){
                this.currentListIndex = this.getListIndex(e.target.dataset.id);
                this.domController.updateToDos(this.toDoLists[this.currentListIndex])
            }
        });
        this.body.addEventListener('click', (e)=>{
            if (e.target.tagName === "BUTTON"){
                let clickedItem = this.toDoLists[this.currentListIndex].listItems.find(item => item.ID === e.target.dataset.id);
                this.domController.displayItem(clickedItem);
            }
        });
        this.itemDisplay.addEventListener('click', (e)=>{
            if (e.target.tagName === "BUTTON" && e.target.id === "exit"){
                this.domController.hideItem();
            }
        })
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