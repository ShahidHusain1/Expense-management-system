const express=require('express');
const {readdirSync}=require('fs');
const cors=require('cors');
const { db } = require('./db/db');
const userRoute=require('./routes/userRoute')
const transaction=require('./routes/transaction')
const app=express();

app.use(express.json());
app.use(cors());

app.get('/',(req,res)=>{
res.send('hello everyone');
})


require("dotenv").config();

const PORT=process.env.PORT || 5000;

//routes
// readdirSync('./routes').map((route) => app.use('/api/v1', require('./routes/' + route)))
app.use("/api/v1/auth",transaction);
app.use("/api/v1/auth", userRoute);

const server=()=>{
    db();

 app.listen(PORT,()=>{
    console.log('APP listen successfully',PORT);
 })
}


server();
