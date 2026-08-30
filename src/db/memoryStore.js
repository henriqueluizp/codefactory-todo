let tasks = [];
let nextId = 1;

async function list() {
  return tasks;
}

async function create(title) {
  const task = { id: nextId++, title, done: false, created_at: new Date().toISOString() };
  tasks.push(task);
  return task;
}

async function update(id, { done, title }) {
  const task = tasks.find((t) => t.id === Number(id));
  if (!task) return null;
  if (typeof done === 'boolean') task.done = done;
  if (typeof title === 'string' && title.trim()) task.title = title.trim();
  return task;
}

async function remove(id) {
  const index = tasks.findIndex((t) => t.id === Number(id));
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = { list, create, update, remove };
