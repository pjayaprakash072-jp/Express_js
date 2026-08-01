const express = require('express')
const mongoose = require('mongoose')
const ejs = require('ejs')
const session = require('express-session')
const sessionstore = require('connect-mongodb-session')(session);
const User = require("./models/User")

const app = express()

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/JP_db")
    .then (()=>{
        console.log("mongodb connedted successfully")
    })
    .catch((err)=>{
        console.log("error occured", err)
    })

    const store = new sessionstore({
        uri : 'mongodb://127.0.0.1:27017/JP_db',
        collection: 'mySessions'
    })
    store.on('error' , (err)=>{
        console.log(err);
    })


    app.use(session({
        secret:"this is secret",
        resave : false,
        saveUninitialized: true,
        store : store
    }))



app.set('view engine' , 'ejs')

// registration to get ejs files by using middleware.

app.use(express.urlencoded({extended : true}))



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

app.post('/register', async (req,res)=>{
    try{

        const {username , email , password}  = req.body;

        const newuser = new User({
            username , email , password
        })
        await newuser.save();
        req.session.personal = newuser.username // adding extra key-value in session.
        res.redirect('/login')
    }
    catch(err){
        console.log("error" , err);
        res.redirect('/signup')
    }
})

app.listen(3000,()=>{
    console.log("server is running successfully");
})