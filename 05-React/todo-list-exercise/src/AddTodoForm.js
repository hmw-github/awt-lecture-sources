import { useState } from "react";
import './AddTodoForm.css';

function AddTodoForm({ todos, setTodos }) {
    const [description, setDescription] = useState('');
    const changeDescription = (event) => {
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
    }

    return (
        <>
            <label>new todo:</label>
            <input type="text" onInput={changeDescription} 
                value={description}/>
            <button onClick={addTodo}>add</button>
        </>
    );
}

export default AddTodoForm;