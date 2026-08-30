const express = require('express');
const path = require('path');
const createTasksRouter = require('./routes/tasks');
const memoryStore = require('./db/memoryStore');

function createApp(store = memoryStore) {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, 'public')));
  app.use('/api/tasks', createTasksRouter(store));
  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  return app;
}

if (require.main === module) {
  const store = process.env.PGHOST ? require('./db/pgStore') : memoryStore;
  const app = createApp(store);
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`To-Do API listening on port ${port}`));
}

module.exports = createApp;
