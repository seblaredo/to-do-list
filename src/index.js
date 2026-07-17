import "./styles.css";
import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import { LogicController } from "./LogicController.js";

const controller = new LogicController();
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-07T12:00", "no notes"), 0);
controller.addItemToList(new ToDo("example 2", "desc", "2026-01-03T12:00", "no notes"), 0);
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-05T12:00", "no notes"), 0);
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-12T12:00", "no notes"), 0);
controller.toDoLists[0].listItems[0].changeComplete();
controller.deleteItemFromList(controller.toDoLists[0].listItems[2].ID, controller.toDoLists[0].ID);
console.log(controller);
controller.createNewList("Projects");
controller.addItemToList(new ToDo("First step", "Bunch of stuff for desc", "2026-07-23T12:00", "no notes"), 1);
controller.addItemToList(new ToDo("Second step", "Bunch of stuff for desc", "2026-07-23T12:00", "no notes"), 1);
