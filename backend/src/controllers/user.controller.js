const userModel=require('../models/user.model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken')

async function register(req,res) {
    const {email,fullname,password}=req.body;

    const isUseralready= await userModel.findOne({email});

if(isUseralready){
     return res.status(400).json({message:"User Exist Already"});
}
else{
    const hashpassword=await bcrypt.hash(password,10);
    const user= await userModel.create({
        fullname:fullname,
        email:email,
        password:hashpassword
    })

    const token = await jwt.sign({id:user._id},process.env.JWT_SECRET_KEY);

    res.cookie("token",token)
    res.status(201).json({message:"User Registered successfully!"});

}

}

async function login(req,res){
    const {email,fullname,password}=req.body;

    const isuserregister= await userModel.findOne({email});
     if(!isuserregister){
        return res.status(400).json({message:"User Not Registered"});
        
     }
     else{
        const checkpassword=await bcrypt.compare(password,isuserregister.password);
        if(!checkpassword){
            return res.status(400).json({message:"Incorrect Password!!"})
        }
        else{
            const token=await jwt.sign({id:isuserregister._id},process.env.JWT_SECRET_KEY);
            res.cookie("token",token);
            res.status(201).json({message:"User Logged in Successfully"});
        }
     }

}


module.exports={register,login};