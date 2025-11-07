const express = require('express');

const app = express()

app.get('/', (req, res) => {
    res.render("home.ejs")
})


const HOST = '127.0.0.1';
const PORT = 3000;

app.listen(PORT, HOST,()=>{
    console.log(`http://${HOST}:${PORT}`)
})