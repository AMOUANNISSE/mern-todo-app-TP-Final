import React, { useState } from "react";
import api from "../axiosConfig";

const TaskList = ({ tasks, setTasks }) => {
  const [filter, setFilter] = useState("all");

  const toggleTask = async (id) => {
    try {
      const res = await api.put(`/tasks/${id}/toggle`);

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? res.data : task
        )
      );
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de la suppression");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed === true;
    if (filter === "pending") return task.completed === false;
    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div>
      <div className="stats">
        <p>Total : {totalTasks}</p>
        <p>Terminées : {completedTasks}</p>
        <p>À faire : {pendingTasks}</p>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>Toutes</button>
        <button onClick={() => setFilter("pending")}>À faire</button>
        <button onClick={() => setFilter("completed")}>Terminées</button>
      </div>

      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li key={task._id} className={task.completed ? "completed" : ""}>
            <span onClick={() => toggleTask(task._id)}>
              {task.completed ? "✅" : "⬜"} {task.title}
            </span>

            <strong className={`priority priority-${task.priority}`}>
              {task.priority}
            </strong>

            <button className="delete-btn" onClick={() => deleteTask(task._id)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
