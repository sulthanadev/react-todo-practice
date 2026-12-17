import React from "react";

const TodoItem = ({ task, handleToggle, handleDelete }) => {
  return (
    <>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => handleToggle(task.id)}
      />
      <span
        style={{ textDecoration: task.completed ? "line-through" : "none" }}
      >
        {task.taskTitle}
      </span>
      <button onClick={() => handleDelete(task.id)}>Delete</button>
    </>
  );
};

export default TodoItem;
