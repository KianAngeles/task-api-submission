const express = require('express');
const swaggerUi = require('swagger-ui-express');
const openapiDocument = require('./openapi.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

// Tasks live in memory only, so restarting the server resets them.
const tasks = [
  { id: 1, title: 'Read the Express guide', done: true },
  { id: 2, title: 'Build the Task API', done: false },
  { id: 3, title: 'Write the README', done: false },
];
let nextId = 4;

function findTask(id) {
  return tasks.find((task) => task.id === Number(id));
}

function isValidTitle(title) {
  return typeof title === 'string' && title.trim() !== '';
}

function sendTaskNotFound(res, id) {
  res.status(404).json({ error: `Task ${id} not found` });
}

app.get('/', (req, res) => {
  res.json({ name: 'Task API', version: '1.0', endpoints: ['/tasks'] });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) return sendTaskNotFound(res, req.params.id);
  res.json(task);
});

app.post('/tasks', (req, res) => {
  const { title, done = false } = req.body ?? {};

  if (!isValidTitle(title)) {
    return res.status(400).json({ error: 'title is required and must be a non-blank string' });
  }
  if (typeof done !== 'boolean') {
    return res.status(400).json({ error: 'done must be true or false' });
  }

  const task = { id: nextId++, title: title.trim(), done };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) return sendTaskNotFound(res, req.params.id);

  const { title, done } = req.body ?? {};

  if (title === undefined && done === undefined) {
    return res.status(400).json({ error: 'Provide title, done, or both' });
  }
  if (title !== undefined && !isValidTitle(title)) {
    return res.status(400).json({ error: 'title must be a non-blank string' });
  }
  if (done !== undefined && typeof done !== 'boolean') {
    return res.status(400).json({ error: 'done must be true or false' });
  }

  if (title !== undefined) task.title = title.trim();
  if (done !== undefined) task.done = done;
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) return sendTaskNotFound(res, req.params.id);

  tasks.splice(tasks.indexOf(task), 1);
  res.status(204).end();
});

// Express sends HTML errors by default; return JSON instead (e.g. for malformed request bodies).
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON' });
  }
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Internal server error' : err.message });
});

app.listen(port, () => {
  console.log(`Task API listening on http://localhost:${port}`);
});
