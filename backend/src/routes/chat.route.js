const express =require('express');
const jwt=require('jsonwebtoken');
const {validateauth}=require('../middleware/auth.middleware')
const chatcontroller=require('../controllers/chat.controller');

const router=express.Router();

router.post('/',validateauth,chatcontroller.chat);

module.exports=router;
