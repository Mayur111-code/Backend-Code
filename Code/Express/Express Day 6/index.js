const express = require('express');

const app = express();


app.use(express.static('public/'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

var url = require('url');

const connection = require('./config/db');

const products = require('./model/productSchema');


const multer = require('multer')

app.get('/', (req, res) => {
 res.render('form.ejs'); 
});



app.post('/register', async (req, res) => {

  try {
    const result = new products(req.body)
    await result.save();

    console.log("Data saved");
    res.status(201).send("Data saved");


    res.redirect('/productdata')



  } catch (error) {
    console.log("failed saved data", error);
    res.status(500).send("data failed to saved");
  }

  // res.send(req.body)
})

app.get('/productdata', async (req, res) => {
  //res.send("product data page")

 

  try {
    const result = await products.find();
    console.log(result);

const obj = {data:result}

    res.render("productdata.ejs", obj);

  } catch (error) {
    console.log(error);
    res.status(500).send("Internal server Error")
  }
})



const PORT = 3000;
const HOST = '127.0.0.1'
app.listen(PORT,HOST,()=>{
    console.log(`http://${HOST}:${PORT}`)
})