const express = require('express')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')

const bodyparser = require('body-parser')
const ejs = require('ejs')
const dotenv = require('dotenv')

const app = express();
const port = 3000;


app.use(express.json());

dotenv.config();
const secretekey = process.env.mysecretekey

app.set('view engine' ,'ejs')
// registration to get ejs files by using middleware.

app.use(express.urlencoded({encoded : true}))

const blocklistedtoken = [];



const verifytoken = (req,res,next)=>{

    const usertoken = req.headers.authorization// here we are taking the token where in postman ->headers ->  Bearer token is there.
    if(usertoken){
        const token = usertoken.split(" ")[1] // because token i seccond positon ie after Bearer token

        if(blocklistedtoken.includes(token)){
            return res.status(200).json("Token no longer valid . please login again")
        }
        jwt.verify(token , secretekey , (err , user)=>{

            if(err){
                res.status(402).json("token not found.  ")
            }else{
                req.user = user
                next()
            }
        })
    }else{
        res.json("you are not authenticated..")
    }


}
// defining two users 

const users = [
    {
        id :"1",
        name : "jaya",
        password:"jaya",
        isAdmin: true
    }
    ,
    {
        id : "2",
        name : "ganesh",
        password: "ganesh",
        isAdmin : false
    }
]
app.get('/api/login/:id' ,(req, res)=>{

    const userid = req.params.id;

    if(userid){
        if(userid === "1"){
            res.redirect("/jaya");
        }else if(userid === '2'){
            res.redirect('/ganesh')
        }
    }
    else{
        res.status(500).json("user not foune")
    }
})


app.get('/jaya', (req, res)=>{
    res.render('jaya')
})
app.get('/ganesh', (req, res)=>{
    res.render('ganesh')
})



app.post('/api/login', (req,res)=>{

    try{
        const{username , password } = req.body;

        const user = users.find((person)=>{
            return person.name === username && person.password === password;
        })

        if(user){

            const accesstoken = jwt.sign(
                {
                    id : user.id,
                    username : user.name, 
                    // password : user.password,
                    isAdmin : user.isAdmin
                },
                secretekey
            )
            res.json(
                {
                    username : user.name,
                    password : user.password,
                    // accesstoken : accesstoken// here the key and value name sare same so we can wirete only key enogught
                    accesstoken
                }
            );
        }
        else{
            res.status(402).json({message : "user credentials not found"})
        }
    }catch(err){
        console.log("error: ", err);
        res.status(500).send("server error");
    }


})


// deleting user(admin can delete any person , individual can delete olny it self)

app.delete('/api/delete/:userid' ,verifytoken, (req,res)=>{


    if(req.user.id === req.params.userid || req.user.isAdmin){
        res.status(200).json("user deleted successfully")
    }else{
        res.status(401).json("you are not allowed to delete this account.")
    }
})


app.post('/api/logout' ,(req,res)=>{

    const usertoken = req.headers.authorization;
    if(!usertoken){
        return res.status(400).json("no token provided");
    }
    const token = usertoken.split(" ")[1];

    blocklistedtoken.push(token);

    res.status(200).json('logout successfully')
})


app.listen(port,()=>{
    console.log(`Server is running at port ${port}`);
})