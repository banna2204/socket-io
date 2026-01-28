import express from 'express'
import {createServer} from 'http';
import { Server } from 'socket.io'; 
import cors from 'cors';

const app = express();
const port = 4000;

app.use(cors({
  origin:'http://localhost:5173',
  methods:['GET','POST'],
  credentials:true
}))

const server = createServer(app);
const io = new Server(server,{
  cors:{
    origin:"http://localhost:5173",
    methods:['GET','POST'],
    credentials:true
  }
});

app.get('/',(req,res)=>{
  res.send("hello");
})

io.on("connection",(socket)=>{
  console.log('connect: ',socket.id);

  socket.on('join-room',(room)=>{
    socket.join(room);
  })

  socket.on('message',({message,room})=>{
    io.to(room).emit('recieved-message',{
      message
    })
  })

  socket.on('disconnect',()=>{
    console.log('disconnected: ',socket.id);
  })
})

server.listen(port,()=>{
  console.log('server on port: ',port);
})