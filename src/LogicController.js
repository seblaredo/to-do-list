import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import { add } from "date-fns";
import { DomController } from "./DomController.js";
import { isValid, parseISO } from 'date-fns';

class LogicController {
    sidebar = document.querySelector("#sidebar");
    body = document.querySelector("#body");
    itemDisplay = document.querySelector("#item");
    newTodoListForm = document.querySelector("#newList");

    constructor() {
        this.currentListIndex = 0;
        this.currentListID = 0;
        this.toDoLists = [];
        this.domController = new DomController();

        if (localStorage.length === 0) {
            this.createNewList("My todo list!");
            this.addItemToList(new ToDo("Example!", "An example of a future to do!", add(new Date(), { days: 3 }), "Example notes!"), this.currentListIndex);
        } else {
            this.retrieveLocalStorage();
        }


        this.sidebar.addEventListener('click', (e) => {
            if (e.target.tagName === "BUTTON" && e.target.id !== "new" && e.target.id !== "delete") {
                this.currentListID = e.target.dataset.id;
                this.currentListIndex = this.getListIndex(e.target.dataset.id);
                this.domController.updateToDos(this.toDoLists[this.currentListIndex])
            } else if (e.target.tagName === "BUTTON" && e.target.id === "new") {
                this.domController.displayNewListForm();
            } else if (e.target.tagName === "BUTTON" && this.toDoLists.length > 1) {
                this.deleteList(e.target.dataset.id);
                console.log(e.target.id);
            }
        });
        this.body.addEventListener('click', (e) => {
            if (e.target.tagName === "BUTTON" && e.target.id !== "newToDo") {
                let clickedItem = this.toDoLists[this.currentListIndex].listItems.find(item => item.ID === e.target.dataset.id);
                this.domController.displayItem(clickedItem);
            } else if (e.target.tagName === "BUTTON") {
                this.domController.displayNewToDo();
            }
        });
        this.itemDisplay.addEventListener('click', (e) => {
            if (e.target.tagName === "BUTTON" && e.target.id === "exit") {
                this.domController.hideItem();
            } else if (e.target.tagName === "BUTTON" && e.target.id === "delete") {
                this.deleteItemFromList(e.target.dataset.id, this.currentListID);
                this.domController.updateToDos(this.toDoLists[this.currentListIndex]);
                this.domController.hideItem();
            } else if (e.target.tagName === "BUTTON" && e.target.id === "complete") {
                let target = this.toDoLists[this.currentListIndex].listItems.find(item => item.ID === e.target.dataset.id);
                target.changeComplete();
                this.domController.updateToDos(this.toDoLists[this.currentListIndex]);
                this.domController.hideItem();
                this.populateLocalStorage();
            }
        });
        this.newTodoListForm.addEventListener('submit', (e) => {
            e.preventDefault();
        });
        this.newTodoListForm.addEventListener('click', (e) => {
            if (e.target.tagName === "BUTTON" && e.target.id !== "new") {
                let listName = document.querySelector("#newList form input");
                this.createNewList(listName.value);
                this.domController.hideListForm();
            } else if (e.target.tagName === "BUTTON" && e.target.id === "new") {
                let title = document.querySelector("#newList form input[name='title']").value;
                let desc = document.querySelector("#newList form input[name='description']").value;
                let dueDate = document.querySelector("#newList form input[name='dueDate']").value;
                let notes = document.querySelector("#newList form textarea[name='notes']").value;
                if (!isValid(parseISO(dueDate))) return;
                this.addItemToList(new ToDo(title, desc, dueDate, notes), this.currentListIndex);
                this.domController.hideListForm();
            }
        });
    }

    addItemToList(item, index) {
        this.toDoLists[index].addItem(item);
        this.toDoLists[index].sortItemsByDueDate();
        this.domController.updateToDos(this.toDoLists[index]);
        this.populateLocalStorage();
    }

    addItemToListFromList(item, list){
        let listIndex = this.toDoLists.findIndex(item => item.ID === list.ID);
        this.addItemToList(item, listIndex);
    }

    deleteItemFromList(itemID, listID) {
        let listIndex = this.toDoLists.findIndex((item) => item.ID === listID);
        let itemIndex = this.toDoLists[listIndex].listItems.findIndex(item => item.ID === itemID);
        this.toDoLists[listIndex].listItems.splice(itemIndex, 1);
        this.domController.updateToDos(this.toDoLists[listIndex]);
        this.populateLocalStorage();
    }

    createNewList(name) {
        this.toDoLists.push(new ToDoList(name));
        this.domController.updateLists(this.toDoLists);
        this.currentListIndex = this.toDoLists.length - 1;
        this.currentListID = this.toDoLists[this.currentListIndex].ID;
        this.populateLocalStorage();
    }

    deleteList(listID) {
        let listIndex = this.toDoLists.findIndex(item => item.ID === listID);
        this.toDoLists.splice(listIndex, 1);
        this.currentListIndex = this.toDoLists.length - 1;
        this.currentListID = this.toDoLists[this.currentListIndex].ID;
        this.domController.updateLists(this.toDoLists);
        this.domController.updateToDos(this.toDoLists[this.currentListIndex]);
        this.populateLocalStorage();
    }

    getListIndex(listID) {
        return this.toDoLists.findIndex(item => item.ID === listID);
    }

    populateLocalStorage() {
        localStorage.clear();
        if (this.storageAvailable("localStorage")) {
            for (let toDoList of this.toDoLists) {
                localStorage.setItem(toDoList.name, JSON.stringify(toDoList));
            }
        }
    }

    retrieveLocalStorage() {
        if (this.storageAvailable("localStorage")) {
                let keys = Object.keys(localStorage),
                i = keys.length;
                let noMethodsList = [];
            while (i--) {
                noMethodsList.push(JSON.parse(localStorage.getItem(keys[i])));
                console.log(JSON.parse(localStorage.getItem(keys[i])));
            }
            for (let r = 0; r<noMethodsList.length; r++){
                this.createNewList(noMethodsList[r].name)
                for(let c = 0; c<noMethodsList[r].listItems.length; c++){
                    let item = new ToDo(noMethodsList[r].listItems[c].title, noMethodsList[r].listItems[c].description, noMethodsList[r].listItems[c]._dueDate, noMethodsList[r].listItems[c].notes);
                    item.complete = noMethodsList[r].listItems[c].complete;
                    this.addItemToList(item, r);
                }
            }
            this.currentListIndex = 0;
            this.currentListID = this.toDoLists[0].ID;
            this.domController.updateToDos(this.toDoLists[0]);
        }
    }

    // from mdn_
    storageAvailable(type) {
        let storage;
        try {
            storage = window[type];
            const x = "__storage_test__";
            storage.setItem(x, x);
            storage.removeItem(x);
            return true;
        } catch (e) {
            return (
                e instanceof DOMException &&
                e.name === "QuotaExceededError" &&
                // acknowledge QuotaExceededError only if there's something already stored
                storage &&
                storage.length !== 0
            );
        }
    }
}

export { LogicController };