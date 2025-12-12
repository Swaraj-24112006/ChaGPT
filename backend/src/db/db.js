const mongoose=require("mongoose");

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGOOSE_URL);
        console.log("Connected to DB");
    }
    catch(err){
        console.log("Error:",err);
    }
    
}  

module.exports = connectDB;