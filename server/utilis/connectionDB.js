import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config({path:"/home/tinega/Documents/Projects/tipme/server/.env"})
//connection to db locall and cloud
const connectionDB=async()=>{
    try {
       await  mongoose.connect(process.env.MONGO_URL);
       console.log("database connected sucessfully")
    } catch (error) {
        console.error("error connection to mongdb ")
    }
}
export default connectionDB