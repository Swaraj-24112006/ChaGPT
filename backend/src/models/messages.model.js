const mongoose=require("mongoose");


const messageSchema=new mongoose.Schema({
    chatid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"chat",
        required:true
    },
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    message:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user","model"],
        required:true
    }
})

const messageModel=new mongoose.model("message",messageSchema);

module.exports=messageModel;