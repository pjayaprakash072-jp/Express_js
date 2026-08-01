const express = require('express')
const mongoose = require('mongoose')
const ejs = require('ejs')


const app = express()

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/JP_db")
.then (()=>{
    console.log("mongodb connedted successfully")
})
.catch((err)=>{
    console.log("error occured", err)
})

app.set('view engine' , 'ejs')

app.get('/login' , (req,res)=>{
    res.render('login')
})

app.get('/signup' , (req,res)=>{
    res.render('signup')
})

app.get('/dashboard' , (req,res)=>{
    res.render('dashboard')
})

app.get('/contact' , (req,res)=>{
    res.send("Contact page");
})

app.listen(3000,()=>{
    console.log("server is running successfully");
})