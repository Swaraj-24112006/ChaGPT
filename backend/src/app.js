const express=require('express');
const cookie=require('cookie-parser');
const authRoute=require('./routes/user.route')
const chatRoute=require('./routes/chat.route')
const cors =require('cors');

const app= express();

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));


app.use(express.json());
app.use(cookie());

// Health check endpoints (required by Render)
app.get('/', (req, res) => res.status(200).json({ status: 'OK' }));
app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }));

app.use('/api/auth',authRoute);
app.use('/api/chat',chatRoute)

module.exports=app;