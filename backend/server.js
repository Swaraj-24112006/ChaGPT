require('dotenv').config();
const app=require('./src/app');
const connectDB=require('./src/db/db')


const httpServer=require('http').createServer(app);
const initServer=require('./src/sockets/socket.server')


connectDB();
const io = initServer(httpServer);

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`)
})