import express from 'express'
import connectDb from './db.js';
import expenseRote from "./routes/Expenserotes.js"
import cors from "cors";
//import expenseSchema from './models/expenseSchema.js';
const app=express();
app.use(express.json());
app.use(cors())
connectDb();
app.use("/api/expense",expenseRote);
//to insert the express details
//app.post("/api/insert",async (req ,res) =>{
// try {
//     const{title,amount,category}=req.body;
//     const newExpense=await expenseSchema.create({
//         title:title,
//         amount:amount,
//         category:category,
//     });
//     res.json({success:true, message:"new ebtry added"})
// } catch (error) {
//     console.log(error);
//     res.json({success:false,message:"some internal errror"})
// }
// });
const PORT=7000;
app.listen(PORT,()=>{
   // console.log("SERVER IS RUNNING ON PORT"+PORT)
    console.log(`SERVER IS RUNNING ON PORT ${PORT}`)})