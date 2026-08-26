const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello World! Deployed successfully via Git, Docker, and Jenkins.');
});

app.listen(PORT, () => {
    console.log(`Hello world. This is the first application.`);
    console.log(`Application running on port ${PORT}`);
});