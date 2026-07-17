import "./styles.css";
import { ToDo } from "./ToDo.js";
import { ToDoList } from "./ToDoList.js";
import { LogicController } from "./LogicController.js";

const controller = new LogicController();
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-07T12:00", "no notes"), 0);
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-03T12:00", "no notes"), 0);
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-05T12:00", "no notes"), 0);
controller.addItemToList(new ToDo("example 2", "desc", "2027-01-12T12:00", "no notes"), 0);
controller.toDoLists[0].listItems[0].changeComplete();
console.log(controller);