const express = require("express");
const router = express.Router()

const  employeeController = require("../controllers/employeeController")

const Employee = require("../models/Employee")


// get , post , put , patch...

// post
router.post('/addemp',employeeController.createEmployee)
// get
router.get('/allemployees',employeeController.getemp)
router.get('/employee/:id' , employeeController.singleemployee)
// ex : http://localhost:3000/employees/employee/6a6b7c26a9d1b237c5d0e458

// put
router.put('/update/:id',employeeController.updateemp)

router.delete('/delete/:id',employeeController.deleteemp)

module.exports = router