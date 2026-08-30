const request = require('supertest');
const createApp = require('../src/server');
const memoryStore = require('../src/db/memoryStore');

const app = createApp(memoryStore);

describe('Tasks API', () => {
  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('rejects creating a task without a title', async () => {
    const res = await request(app).post('/api/tasks').send({});
    expect(res.status).toBe(400);
  });

  it('creates, lists, updates and deletes a task', async () => {
    const createRes = await request(app).post('/api/tasks').send({ title: 'Buy milk' });
    expect(createRes.status).toBe(201);
    expect(createRes.body.title).toBe('Buy milk');
    expect(createRes.body.done).toBe(false);

    const id = createRes.body.id;

    const listRes = await request(app).get('/api/tasks');
    expect(listRes.status).toBe(200);
    expect(listRes.body.some((t) => t.id === id)).toBe(true);

    const updateRes = await request(app).patch(`/api/tasks/${id}`).send({ done: true });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.done).toBe(true);

    const deleteRes = await request(app).delete(`/api/tasks/${id}`);
    expect(deleteRes.status).toBe(204);

    const updateMissingRes = await request(app).patch(`/api/tasks/${id}`).send({ done: true });
    expect(updateMissingRes.status).toBe(404);
  });
});
