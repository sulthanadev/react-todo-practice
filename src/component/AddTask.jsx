import React from "react";
import { useState } from "react";
const AddTask = ({ taskSkeleton }) => {
  const [taskName, setTaskName] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!taskName.trim()) return;
    taskSkeleton(taskName);
    setTaskName("");
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
          placeholder="Enter your task"
        />
        <button type="submit">Add Task</button>
      </form>
    </>
  );
};

export default AddTask;
