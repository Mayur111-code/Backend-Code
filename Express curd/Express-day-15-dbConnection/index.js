// const express = require('express');
// const mongoose = require('mongoose');



// const app = express();
// //middleware
// //static file serve 
// app.use(express.static("public/"));

// //post method data
// app.use(express.urlencoded({extended:true}));
// //url
// var url = require('url');

// //parse data into json
// app.use(express.json());

// const connection = require('./config/db')

// const users = require('./model/userSchema');


// app.get('/', (req, res) => {
//    res.render("registration.ejs")
// })

// app.post('/saveform', async(req, res) => {
// //   const data = [req.body]
// //   res.render('data.ejs', {data})
// //const result=req.body;
// const result = new users(req.body)
// const data = await result.save();
// res.send(data)
// console.log(data)


// })
 

// const HOST = '127.0.0.1';
// const PORT = 3000;
// app.listen(PORT,HOST,()=>{
//     console.log(`http://${HOST}:${PORT}`);
// })

const express = require('express');

const app = express()

app.use(express.static("public/"));

app.use(express.urlencoded({extended:true}));

app.use(express.json());

var url = require('url')

const connection = require("./config/db");
const users = require('./model/userSchema');



app.get('/', (req, res) => {
    res.render("registration.ejs");
})

app.post('/saveform', async (req, res) => {
    const data = new users (req.body)
    const result = await data.save()
    res.send(result)

   
})

const HOST = '127.0.0.1';
const PORT = 3000;

app.listen(PORT,HOST,()=>{
    console.log(`http://${HOST}:${PORT}`);
})