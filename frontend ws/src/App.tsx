import { useEffect, useState } from "react";

const App = () => {
  const [socket, setSocket] = useState<null | WebSocket>(null);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socket.onopen = () => {
      console.log("Connected");
      setSocket(socket);

      socket.onmessage = (message) => {
        console.log("Received message:", message.data);
        setMessages((m) => [...m, message.data]);
      };
    };
    return () => {
      socket.close();
    };
    
  }, []);

  if (!socket) {
    return <div>Conecting to the server, please wait ....</div>;
  }

  return (
    <div className="app">
      <input
        onChange={(e) => {
          setInput(e.target.value);
        }}
        name="text message"
        type="string"
        placeholder="Type a messsage to broadcast"
      ></input>
      <button
        onClick={() => {
          socket.send(input);
        }}
      >
        Send
      </button>

      <div className="messagebox">
        <h1> All messages </h1>


        {messages.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </div>
    </div>
  );
};

export default App;
