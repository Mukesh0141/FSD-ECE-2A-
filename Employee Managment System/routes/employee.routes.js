import express from 'express'
const router = express.Router()
import { createEmployee, deleteEmployee, getEmployeeById, getEmployees, updateEmployee} from '../controllers/employee.controllers.js'


router.get("/", getEmployees)
router.post("/", createEmployee)
router.get("/:id", getEmployeeById)
router.put("/:id", updateEmployee)
router.delete("/:id", deleteEmployee)

export default router