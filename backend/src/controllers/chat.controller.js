const chatModel=require('../models/chat.model');

async function chat(req,res){
    const user=req.user;
    const title=req.body.title;

    const chat= await chatModel.create({
        user:user._id,
        title:title
    })

    res.status(201).json({
        message:"Chat Created Successfully!!",
        details:{
            id:chat._id,
            title:chat.title,
            last_updated:chat.lastupdated
        }
    })

}

module.exports={chat};