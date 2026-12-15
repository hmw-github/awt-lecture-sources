import { useState } from "react";
import './AddTodoForm.css';

function AddTodoForm({ todos, setTodos }) {
    const [pristine, setPristine] = useState(true);
    const [description, setDescription] = useState('');
    const changeDescription = (event) => {
        setPristine(false);
        const value = event.target.value;
        setDescription(value);
    };
    const addTodo = () => {
        // create a new task from description
        const newTodo = {
            id: Date.now(),
            description: description,
            status: 'open'
        };
        // set new todos
        setTodos([...todos, newTodo]); // append new todo
        setDescription(''); // init description & input (rerendered)
        setPristine(true);
    }

    const disabled = description.trim().length == 0 ? 'disabled' : '';

    return (
        <>
            <label>new todo:</label>
            <input className={!pristine && description.trim().length == 0 ? "error" : ""} 
                type="text" onInput={changeDescription} 
                value={description}/>
            <button onClick={addTodo} disabled={disabled}>add</button>
        </>
    );
}

export default AddTodoForm;