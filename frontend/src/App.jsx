import React, { useEffect, useMemo, useState } from 'react'
import {io} from 'socket.io-client'

const App = () => {
  const socket = useMemo(()=>io('http://localhost:4000'),[])

  const [message,setMessage] = useState('');
  const [room, setRoom] = useState('');
  const [socketId, setSocketId] = useState('');
  const [messages,setMessages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!message || !room) return;

    socket.emit('message',{message,room});
    socket.emit('join-room',room);
    setMessage("");
  }


  useEffect(()=>{
    socket.on('connect',()=>{
      setSocketId(socket.id);
    })

    socket.on('recieved-message',(data)=>{
      setMessages(prev=>[...prev,data]);
    })
    return () => {
      socket.off("connect");
      socket.off("received-message");
    };
  }, [socket]);


  return (
    <div>
      <h4>{socketId}</h4>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter message' onChange={(e)=>{setMessage(e.target.value)}} value={message}/>
        <input type="text" placeholder='Enter room id' onChange={(e)=>{setRoom(e.target.value)}} value={room}/>
        <button type='submit'>Send</button>
      </form>
      {messages.map((item,i)=>(
        <p key={i}>{item.message}</p>
      ))}

      
    </div>
  )
}

export default App
