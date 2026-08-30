const pool = require('./pool');

async function list() {
  const { rows } = await pool.query('SELECT * FROM tasks ORDER BY id');
  return rows;
}

async function create(title) {
  const { rows } = await pool.query(
    'INSERT INTO tasks (title) VALUES ($1) RETURNING *',
    [title]
  );
  return rows[0];
}

async function update(id, { done, title }) {
  const { rows } = await pool.query(
    `UPDATE tasks SET
       done = COALESCE($2, done),
       title = COALESCE($3, title)
     WHERE id = $1
     RETURNING *`,
    [id, typeof done === 'boolean' ? done : null, title || null]
  );
  return rows[0] || null;
}

async function remove(id) {
  const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
  return rowCount > 0;
}

module.exports = { list, create, update, remove };
