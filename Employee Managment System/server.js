import express from 'express'
import connectDB from "./config/db.js"
import employeeRoutes from "./routes/employee.routes.js"
import dotenv from 'dotenv'
import morgan from 'morgan'

dotenv.config()
const app= express()

// connect to database
connectDB()
app.use(express.json())
app.use(morgan())
app.use("/api/v1/employees", employeeRoutes)

app.listen(process.env.PORT, ()=>{
    console.log("Server is running...")
})