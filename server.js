const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from the Task API!');
});

app.listen(port, () => {
  console.log(`Task API listening on http://localhost:${port}`);
});
