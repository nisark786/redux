import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask, editTask } from "./todoSlice";
import { createSelector } from "reselect";

// Selector using reselect
const selectTasks = createSelector(
  state => state.todo.tasks,
  tasks => tasks
);

const TodoApp = () => {
  const tasks = useSelector(selectTasks);
  const dispatch = useDispatch();
  const [taskText, setTaskText] = useState("");
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!taskText) return;
    if (editId) {
      dispatch(editTask({ id: editId, text: taskText }));
      setEditId(null);
    } else {
      dispatch(addTask(taskText));
    }
    setTaskText("");
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setTaskText(task.text);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Redux Toolkit Todo App</h2>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>{editId ? "Update" : "Add Task"}</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ marginTop: "10px" }}>
            {task.text}
            <button onClick={() => handleEdit(task)} style={{ marginLeft: "10px" }}>Edit</button>
            <button onClick={() => dispatch(deleteTask(task.id))} style={{ marginLeft: "5px" }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
