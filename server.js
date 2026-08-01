// const express = require("express");
// const dotenv = require("dotenv");
// const mongoose = require("mongoose");
// const bodyparser = require("body-parser")
// const employeeroutes = require("./routes/employeeroutes")
// const ejs = require('ejs')
// const app = express();

// dotenv.config();

// const port = process.env.PORT || 3000;

// app.use(bodyparser.json())

// // server side rendering using ejs.

// // ejs registering.
// app.set("view engine" ,'ejs') 

// // rendering simpel page.
// app.get('/items' , (req,res)=>{
//     res.render("samplePage")
// })
// // for complete info  go for index.js file.



// //=======================================================
// // mongodb connection
// mongoose.connect(process.env.MONGO_URI)
//     .then(()=>{
//         console.log("mongodb connection successfull")
//     })
//     .catch((err)=>{
//         console.log("error" ,err);
//     })








// // =======================================
// // CRUE OPERATIONS ON EMPLOYEES.
// app.use('/employees',employeeroutes)
// // =======================================
// app.get("/", (req , res)=>{
//     res.send("reouting is successfully");
// })





// // =======================================
// // starting the server at port : 3000
// app.listen(port , ()=>{
//     console.log(`server is running at port:${port}`);
// })

