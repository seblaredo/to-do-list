import {formatDistanceToNow, isValid} from 'date-fns';

class ToDo {
    constructor(title, description, dueDate, notes){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.notes = notes;
        this.complete = false;
        this.ID = crypto.randomUUID();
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

    deadlinePassed(){
        if ((this._dueDate - new Date()) < 0){
            return true;
        } else {
            return false;
        }
    }
}

export {ToDo};