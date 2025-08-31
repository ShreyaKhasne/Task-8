import React, { useState } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");        // input field value
  const [tasks, setTasks] = useState([]);      // list of tasks

  // Handle input change
  const handleChange = (e) => {
    setTask(e.target.value);
  };

  // Add task to the list
  const addTask = () => {
    if (task.trim() === "") return;  // ignore empty tasks
    setTasks([...tasks, task]);
    setTask(""); // clear input
  };

  // Delete task from the list
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">✅ To-Do List</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={task}
          onChange={handleChange}
          placeholder="Enter a task..."
          className="border rounded-lg px-3 py-2 w-64"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      <ul className="w-72">
        {tasks.map((t, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white shadow rounded-lg px-3 py-2 mb-2"
          >
            <span>{t}</span>
            <button
              onClick={() => deleteTask(index)}
              className="text-red-500 hover:text-red-700"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
