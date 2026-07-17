import {formatDistanceToNow, isValid} from 'date-fns';

class ToDo {
    constructor(title, description, dueDate, notes){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.notes = notes;
        this.complete = false;
    }

    set dueDate(date){
        const formattedDate = new Date(date);
        if (isValid(formattedDate)){
            this._dueDate = formattedDate;
        }
    }

    timeToDueDate(){
        return formatDistanceToNow(this._dueDate);
    }

    changeComplete(){
        this.complete = !this.complete;
    }
}

export {ToDo};