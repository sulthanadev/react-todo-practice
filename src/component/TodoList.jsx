import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, handleDelete, handleToggle }) => {
  return (
    <>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          handleToggle={handleToggle}
          handleDelete={handleDelete}
        />
      ))}
    </>
  );
};

export default TodoList;
