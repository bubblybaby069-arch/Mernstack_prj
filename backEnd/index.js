const express=require('express')
const RunServer = require("./database/connection");
const userRouter=require('./routes/userRoutes');
const cors=require('cors')


const app=express()//2
const PORT=3000


app.use(express.json())

//json :javascript object notation
//used to transmit the data in json format
app.use(cors())
//cors:cross orgin  reswourse sharing
//to connect frontenEND(5173) AND  backend(3000)





app.get('/',(req,res)=> {
    res.json('backend connected ')
})
RunServer()//5
app.use('/api',userRouter)
app.listen(PORT , ()=> { //6
    console.log(`server is running on http://localhost:${PORT}`)
})