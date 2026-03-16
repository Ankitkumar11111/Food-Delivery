import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://ankitkumarc:ankit1234@cluster0.e4ruhir.mongodb.net/food-delivery').then(()=>console.log("DB Connected"));
}