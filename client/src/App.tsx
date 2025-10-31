import { useRef, useEffect, useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:8080');
    socketRef.current = socket;

    socket.onopen = () => {
      console.log('Connected to WebSocket server');
    }

    socket.onmessage = (event) => {
      setMessages(prevMessages => [...prevMessages, event.data]);
    }

    socket.onclose = () => {
      console.log('Disconnected from WebSocket server');
    }

    return () => {
      socket.close();
    }
  }, []);

  const sendMessage = () => {
    if (socketRef.current && input.trim() !== "") {
      socketRef.current.send(input);
      setInput("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📡 Real-Time WebSocket Demo</h2>
      
      <div>
        <input value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message.." 
          style={{ padding: 8, marginRight: 10 }}
        />
        
        <button onClick={sendMessage}>
          Send
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        {messages.map((msg, i) => (
          <p key={i}>🔔 {msg}</p>
        ))}
      </div>
  </div>
  )
}

export default App
