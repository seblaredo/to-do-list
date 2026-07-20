import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import {add} from "date-fns";
import { DomController } from "./DomController.js";

class LogicController {
    sidebar = document.querySelector("#sidebar");
    body = document.querySelector("#body");
    itemDisplay = document.querySelector("#item");

    constructor(){
        this.currentIndex = 0;
        this.currentListID = 0;
        this.toDoLists = [];
        this.domController = new DomController();
        this.createNewList("My todo list!");
        
        this.addItemToList(new ToDo("Example!", "An example of a future to do!", add(new Date(), {days: 3}), "Example notes!"), this.currentListIndex);
        this.sidebar.addEventListener('click',(e)=>{
            if (e.target.tagName === "BUTTON"){
                this.currentListID = e.target.dataset.id;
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
            } else if (e.target.tagName === "BUTTON" && e.target.id === "delete"){
                this.deleteItemFromList(e.target.dataset.id, this.currentListID);
                this.domController.updateToDos(this.toDoLists[this.currentListIndex]);
                this.domController.hideItem();
            } else if (e.target.tagName === "BUTTON" && e.target.id === "complete"){
                let target = this.toDoLists[this.currentListIndex].listItems.find(item => item.ID === e.target.dataset.id);
                target.changeComplete();
                this.domController.updateToDos(this.toDoLists[this.currentIndex]);
                this.domController.hideItem();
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
        this.currentListIndex = this.toDoLists.length -1;
        this.currentListID = this.toDoLists[this.currentListIndex].ID;
    }

    deleteList(listID){
        let listIndex = this.toDoLists.findIndex(item => item.ID === listID);
        this.toDoLists.splice(listIndex, 1);
        this.currentListIndex = this.toDoLists.length -1;
        this.currentListID = this.toDoLists[this.currentListIndex].ID;
        this.domController.updateLists(this.toDoLists);
        this.domController.updateToDos(this.toDoLists[this.currentListIndex]);
    }

    getListIndex(listID){
        return this.toDoLists.findIndex(item => item.ID === listID);
    }

}

export {LogicController};