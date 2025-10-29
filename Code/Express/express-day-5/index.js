const express = require('express');
const app = express();

app.set('view engine', 'ejs');   // ✅ this tells Express to use EJS
app.set('views', __dirname + '/views');


app.use(express.static('public/'));
app.use(express.urlencoded({ extended: true }));

const connection = require('./db/db');
const users = require('./model/userSchema')

var url = require('url')


app.get('/', (req, res) => {
    res.render('register');
});

app.post('/register', async (req, res) => {
    const result = new users(req.body);
    const data= await result.save()
    res.send(data)
});

const HOST = '127.0.0.1';
const PORT = 3000;
app.listen(PORT, HOST, () => {
    console.log(`http://${HOST}:${PORT}`);
});