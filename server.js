const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

// Tasks live in memory only, so restarting the server resets them.
const tasks = [
  { id: 1, title: 'Read the Express guide', done: true },
  { id: 2, title: 'Build the Task API', done: false },
  { id: 3, title: 'Write the README', done: false },
];

function findTask(id) {
  return tasks.find((task) => task.id === Number(id));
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

app.listen(port, () => {
  console.log(`Task API listening on http://localhost:${port}`);
});
