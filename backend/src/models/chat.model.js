const mongoose=require('mongoose');

const chat=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    title:{
        type:String,
        required:true
    },
    lastupdated:{
        type:Date,
        default:Date.now
    }
},{
    timestamps:true
})

const chatModel= new mongoose.model('chat',chat);

module.exports=chatModel;