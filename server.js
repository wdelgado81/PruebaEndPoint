const express = require('express');
const connectDatabase = require('./app/database/databaseInit')
const {SERVER_PORT} = require('./app/constants')
const userRouter = require('./app/routes/userRoutes')

const app = express();
connectDatabase()
app.use(express.json())
app.use("/api/v1/users", userRouter)
app.listen(SERVER_PORT,()=>{
    console.log(`The server is running ${SERVER_PORT}`)
})