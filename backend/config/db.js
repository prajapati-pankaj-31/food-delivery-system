// import mongoose from "mongoose";

// export const connectDB = async () => {
//     await mongoose.connect('mongodb+srv://prajapatipankaj9569_db_user:Pankaj9569@cluster0.xvxvsnk.mongodb.net/food-del').then(()=>console.log("DB Connected"));
// }

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};