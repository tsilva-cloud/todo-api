const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Armazena as tarefas apenas durante a execucao do processo.
let nextTaskId = 1;
const tasks = [];

app.get('/', (req, res) => {
  res.json({
    message: 'API de tarefas em memoria funcionando',
    endpoints: ['GET /tasks', 'POST /tasks', 'DELETE /tasks/:id'],
  });
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';

  if (!title) {
    return res.status(400).json({
      error: 'O titulo da tarefa e obrigatorio.',
    });
  }

  // Mantem apenas os campos que a API controla e conhece.
  const task = {
    id: nextTaskId,
    title,
    completed: typeof req.body?.completed === 'boolean' ? req.body.completed : false,
    createdAt: new Date().toISOString(),
  };

  nextTaskId += 1;
  tasks.push(task);

  return res.status(201).json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  if (!Number.isInteger(taskId) || taskIndex === -1) {
    return res.status(404).json({
      error: 'Tarefa nao encontrada.',
    });
  }

  tasks.splice(taskIndex, 1);
  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API de tarefas ouvindo na porta ${PORT}`);
});
