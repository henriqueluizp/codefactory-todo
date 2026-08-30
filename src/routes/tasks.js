const express = require('express');

function createTasksRouter(store) {
  const router = express.Router();

  router.get('/', async (req, res) => {
    const tasks = await store.list();
    res.json(tasks);
  });

  router.post('/', async (req, res) => {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'title is required' });
    }
    const task = await store.create(title.trim());
    res.status(201).json(task);
  });

  router.patch('/:id', async (req, res) => {
    const { id } = req.params;
    const { done, title } = req.body;
    const task = await store.update(id, { done, title });
    if (!task) return res.status(404).json({ error: 'task not found' });
    res.json(task);
  });

  router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    const deleted = await store.remove(id);
    if (!deleted) return res.status(404).json({ error: 'task not found' });
    res.status(204).end();
  });

  return router;
}

module.exports = createTasksRouter;
