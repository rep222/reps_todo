import { useState } from "react";
function TaskForm(props) {
    const [inputValue, setInputValue] = useState('');
    return(
        <form onSubmit={ (e) => {
            e.preventDefault();
            if(inputValue.trim()){
                props.onAdd(inputValue);
                setInputValue('')
            }
   ;
        }}>
            <input type="text" autoFocus className="form-control" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
            <button type="submit" className="btn btn-primary mt-2">Add Task</button> 
        </form>

    );
}

export default TaskForm;