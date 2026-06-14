const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

// Récupérer les tâches de l'utilisateur connecté
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Ajouter une tâche
router.post("/", auth, async (req, res) => {
  try {
    const { title, priority } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Le titre de la tâche est obligatoire" });
    }

    const task = new Task({
      title,
      priority: priority || "Moyenne",
      user: req.user.id
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur lors de l'ajout" });
  }
});

// Bonus : marquer une tâche comme terminée / non terminée
router.put("/:id/toggle", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée ou non autorisée" });
    }

    task.completed = !task.completed;
    await task.save();

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur lors de la mise à jour" });
  }
});

// Supprimer une tâche
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée ou non autorisée" });
    }

    res.json({ message: "Tâche supprimée" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur lors de la suppression" });
  }
});

module.exports = router;
