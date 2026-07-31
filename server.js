const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bodyparser = require("body-parser")
const employeeroutes = require("./routes/employeeroutes")
const app = express();

dotenv.config();

const port = process.env.PORT || 3000;

app.use(bodyparser.json())



mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("mongodb connection successfull")
    })
    .catch((err)=>{
        console.log("error" ,err);
    })


    app.use('/employees',employeeroutes)


app.get("/", (req , res)=>{
    res.send("reouting is successfully");
})

app.listen(port , ()=>{
    console.log(`server is running at port:${port}`);
})

