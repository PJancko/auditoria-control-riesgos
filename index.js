const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Tabla "tasks" en memoria volátil
let tasks = [
    { id: 1, title: 'Revisar imágenes base', completed: false },
    { id: 2, title: 'Configurar Trivy en GitHub Actions', completed: true }
];

// Ruta para obtener las tareas
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Ruta para agregar una tarea
app.post('/tasks', (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});