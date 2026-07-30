const express = require('express');

const app = express();

const port = 3000;

// creating webserver
app.listen(port,()=>{
    console.log("Server started and running successfully")
})

// creating routes

app.get("/apple" , (req, res)=>{
    res.send("Apple is in red color");
})



// working with middlewares

// 1. creating routes.



app.get("/login" , (req , res)=>{
    res.send("LOGIN")
})

app.get("/register" , (req , res)=>{
    res.send("REGISTER")
})

app.get("/user/121" , (req , res)=>{
    res.send("you searched for 121")
}) 


// 2. middleware registeration
// by usign use() function
// example 

// app.use((req,res ,next) =>{
//     if(10<20){
//         next()
//     }
// })


// route specific middleware.
const homehandler = ((req,res ,next) =>{
    if(10>20){
        next()
    }else{
        res.send("sorry you are not allowed.")
    }
})

app.get("/home" , homehandler , (req , res)=>{
    res.send("HOME")
})
// here the 10>20 it is false so what ever the routes we fetch after this middle war are about to NOT work.





