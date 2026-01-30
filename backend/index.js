import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import dotenv from 'dotenv'
import connectDb from './utils/db.js';
import userrouter from './routes/user.routes.js';
import companyRouter from './routes/company.routes.js';
import jobRouter from './routes/job.routes.js';
dotenv.config({})
const app=express();
const port=process.env.PORT||8000
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());
app.use("/api/user",userrouter);
app.use("/api/company",companyRouter)
app.use("/api/job",jobRouter)
// const corsOptions={
//   origin:'http://localhost:5173',
//   credentials:true
// }
// app.use(cors(corsOptions))
app.get("/home",(req,res)=>{
  return res.json({message:'I am from backend'})
})


app.listen(port,()=>{
  connectDb();
  console.log(`Server started at port ${port}`)
})