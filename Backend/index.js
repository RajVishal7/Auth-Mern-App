const express = require('express')
const app = express();
require('dotenv').config();

const port = process.env.PORT || 8080;

app.get('/ping', (req, res) => {
    res.send('PONG');
});

app.listen(port, () => {
    console.log(`server is running on ${port}`);
});