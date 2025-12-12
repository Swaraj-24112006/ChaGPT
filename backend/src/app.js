const express=require('express');
const cookie=require('cookie-parser');
const authRoute=require('./routes/user.route')
const chatRoute=require('./routes/chat.route')
const cors =require('cors');

const app= express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(express.json());
app.use(cookie());


app.use('/api/auth',authRoute);
app.use('/api/chat',chatRoute)

module.exports=app;