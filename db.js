import mongoose from 'mongoose';
// const MANGO_URI ="mongodb://localhost:27017/expenseCurd";
const MANGO_URI ="mongodb+srv://cchiragngowda_db_user:cchiragngowda_db_user@cluster0.s45hlih.mongodb.net/expenseCurd";

const connectDb=async ()=>{
    try {
        await mongoose.connect( MANGO_URI);
        console.log("mangodb connected")
    } catch (error) {
        console.log(error);
    }
};
export default connectDb;