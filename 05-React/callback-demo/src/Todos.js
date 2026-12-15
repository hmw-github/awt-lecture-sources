import { memo } from 'react';

const Todos = ({ todos, addTodo }) => {
  console.log("child render");
  return (
    <fieldset>
      <legend>Child Component</legend>
      <h3>My Todos</h3>
      {todos.map((todo, index) => {
        return <p key={index}>{todo}</p>;
      })}
      <button onClick={addTodo}>Add Todo</button>
    </fieldset>
  );
};

export default memo(Todos);
//export default Todos;