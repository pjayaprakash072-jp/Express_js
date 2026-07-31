const { json } = require("body-parser");
const Employee = require("../models/Employee")


// create new employee.
const createEmployee = async (req ,res)=>{
    try{
        // const {name , email , phone , city} = req.body 
        // const employee = new Employee({
        //     name , email , phone , city 
        // })
        const employee = new Employee(req.body); // same this as above.


        await employee.save()
        res.status(201).json(employee)


    }
    catch(err){
        console.log("there is an error:",err)
        res.status(500).json({message : "server error"})
    }
}


// get
const getemp = async (req, res)=>{
    try{
        const employees = await Employee.find();

        res.status(200).json(employees)
    }
    catch(err){
        console.error("there is an error",err)
        res.status(500).json({message: "server error"})
    }
}

const singleemployee = async (req,res)=>{
    try{
        const employee = await Employee.findById(req.params.id)


        if(!employee){
            return res.status(404).json(employee)
        }
        res.status(200).json({employee})
    }
    catch(err){
        console.error("there is an error" ,err);
        res.status(500).json({message:"server error"})
    }
}

//put

const updateemp = async (req, res)=>{
    try{
        const{name , email, phone, city}  = req.body;

        const myemp = await Employee.findByIdAndUpdate(
            req.params.id,
            {name , email, phone, city},
            { new: true }// by chatgpt.
        )

        if(!myemp){
            return res.status(404).json({message: "employee not found"})
        }

        res.status(200).json(myemp)
    }catch(err){
        console.error("there is an error" , err);
        res.status(500).json({message: "server error"})
    }
}


// delete 

const deleteemp = async (req,res)=>{
    try{
        const deleteemployee = await Employee.findByIdAndDelete(req.params.id)

        res.status(204).json({message:"employe deleted successfully"})
    }
    catch(err){
        console.error("there is an error" , err);
        res.status(504).json({message: "server error"});
    }

}

module.exports = {createEmployee , getemp , singleemployee,updateemp , deleteemp}