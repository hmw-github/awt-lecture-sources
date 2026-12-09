

function TodoItems({ todos, setTodos }) {
    const done = (todo) => {
        // set todo state to closed
        todo.status = 'closed';
        setTodos([...todos]); // refresh component
    };

    let output = <p>No todos, enjoy your day!</p>;
    const openTodos = todos.filter(todo => todo.status == 'open');

    if (openTodos.length > 0) {
        const items = openTodos
        .map(todo => {
                return <li key={todo.id}>
                        {todo.description}
                        <button onClick={() => done(todo)}>done</button>
                    </li>;
            });
        output = <ul>{items}</ul>;
    }

    return <>
            <h2>Current Todos</h2>
            {output}
          </>;
}

export default TodoItems;