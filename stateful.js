const express = require('express')
const mongoose = require('mongoose')
const ejs = require('ejs')
const session = require('express-session')
const sessionstore = require('connect-mongodb-session')(session);
const User = require("./models/User")
const bcrypt = require('bcryptjs')

const app = express()

const port = 3000;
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
    // optional showing error.
    store.on('error' , (err)=>{
        console.log(err);
    })

//usage of sessions in application.
    app.use(session({
        secret:"this is secret",
        resave : false,
        saveUninitialized: false, // if true the session will also there if user logouted.
        store : store
    }))



app.set('view engine' , 'ejs')

// registration to get ejs files by using middleware.

app.use(express.urlencoded({extended : true}))

// middleware to check authengication. like going ot dashboard only after login.
const checkauthentication = (req, res , next)=>{

    if(!req.session.isAuthencated){
        return res.redirect('/signup')
    }
    next()
}
// routes of pages.
app.get('/login' , (req,res)=>{
    res.render('login')
})

app.get('/signup' , (req,res)=>{
    res.render('signup')
})

app.get('/dashboard' ,checkauthentication, (req,res)=>{
    res.render('dashboard')
})

app.get('/contact' , (req,res)=>{
    res.send("Contact page");
})

// app.post('/register', async (req,res)=>{
//     try{

//         const {username , email , password}  = req.body;

//         const newuser = new User({
//             username , email , password
//         })
//         await newuser.save();
//         req.session.personal = newuser.username // adding extra key-value in session.
//         res.redirect('/login')
//     }
//     catch(err){
//         console.log("error" , err);
//         res.redirect('/signup')
//     }
// })


// including authenticating  for register.

app.post('/register' , async (req, res)=>{
    try{
            const {username , email , password} = req.body;

        const useristhere = await User.findOne({username})

        if(useristhere){
            return res.redirect('/signup')
        }

        const hashpassword = await bcrypt.hash(password,12)
    
        const user = new User({
            username, email , password : hashpassword
        })
        req.session.person = user.username
        await user.save();
        res.redirect('/login')
        }
        catch(err){
            console.log("error", err)
        }
    })


    // login routes with validating password . .... AND creating session variable ie checkauthencated....= true.
    app.post('/user-login' , async(req,res)=>{

        try{

            const {email, password} = req.body;

            console.log(email , "pasword" , password);

            const user = await User.findOne({email});

            if(!user){
                return res.redirect('/signup')
            }


            const checkpass =  await bcrypt.compare(password , user.password)

            if(!checkpass){
                return res.redirect('/login')
            }

            req.session.isAuthencated = true;

            res.redirect('/dashboard')


        }catch(err){
            console.log("error" , err)
        }
    })

    // destroying session

    app.post('/logout', (req, res)=>{
        req.session.destroy((err)=>{
            if(err) throw err;
            res.redirect('/signup')
        })
    })




app.listen(port,()=>{
    console.log("server is running successfully");
})