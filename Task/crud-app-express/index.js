const express = require('express');

const app = express();

const url = require('url')

app.use(express.urlencoded({extended:true}));

app.use(express.static('public/'))