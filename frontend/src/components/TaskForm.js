import React, { useState } from "react";
import api from "../axiosConfig";

const TaskForm = ({ setTasks }) => {
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Moyenne");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    try {
      const res = await api.post("/tasks", {
        title: newTask,
        priority
      });

      setTasks((prevTasks) => [res.data, ...prevTasks]);
      setNewTask("");
      setPriority("Moyenne");
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de l'ajout de la tâche");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Nouvelle tâche"
        required
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="Faible">Priorité faible</option>
        <option value="Moyenne">Priorité moyenne</option>
        <option value="Haute">Priorité haute</option>
      </select>

      <button type="submit">Ajouter</button>
    </form>
  );
};

export default TaskForm;
