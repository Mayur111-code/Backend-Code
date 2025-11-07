const express = require('express');
const app = express()
app.use(express.static('public/'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
const multer = require('multer')


app.get('/', (req, res) => {
    res.render('home.ejs');
})




const HOST = '127.0.0.1';
const PORT = 3000 || process.env.PORT


app.listen(PORT,HOST,()=>{
    console.log(`http://${HOST}:${PORT}`)
})