import { WebSocketServer } from "ws";

const PORT = 8080;
const wss = new WebSocketServer({ port: PORT });

console.log(`✅ WebSocket server is running on ws://localhost:${PORT}`);

// When a client connects
wss.on("connection", (socket) => {
  console.log("🔗 New client connected");

  // Send a welcome message to the client
  socket.send(JSON.stringify({ message: "Welcome to the chat!" }));

  // Listen for messages from the client
  socket.on("message", (message) => {
    console.log("📨 Received:", message.toString());

    // Broadcast the message to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(message.toString());
      }
    });
  });

  // When a client disconnects
  socket.on("close", () => {
    console.log("❌ Client disconnected");
  });
});
