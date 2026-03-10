const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let todos = [
    { id: 1, text: "Belajar Express.js", completed: false },
    { id: 2, text: "Membuat REST API", completed: false },
    { id: 3, text: "Testing dengan Postman", completed: true }
];


app.get('/api/todos', (req, res) => {
    res.json({
        success: true,
        message: "Data to-do berhasil diambil",
        data: todos
    });
});


app.post('/api/todos', (req, res) => {
    const newTodo = {
        id: todos.length + 1,
        text: req.body.text,
        completed: false
    };
    todos.push(newTodo);
    res.status(201).json({
        success: true,
        message: "Data to-do berhasil ditambahkan",
        data: newTodo
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});