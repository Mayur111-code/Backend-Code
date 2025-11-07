const express = require('express');
const app = express();
const bcrypt = require('bcrypt')


app.use(express.static("public/"));

app.use(express.urlencoded({extended:true}));

app.use(express.json());

app.get('/', (req, res) => {
    res.render("login.ejs")
})

app.getco('/loginpage', (req, res) => {
    res.send("this is the login page")
})

const HOST = '127.0.0.1';
const PORT = 3000;
app.listen(PORT,HOST,()=>{
    console.log(`http://${HOST}:${PORT}`);
})