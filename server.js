import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();

// Create HTTP server
const server = http.createServer(app);

// Create Socket.IO server
const io = new Server(server, {
    cors: {
        origin: "*", // allow frontend
    },
});

// Socket connection
io.on("connection", (socket) => {
    console.log("✅ User connected:", socket.id);

    // Listen message from frontend
    socket.on("message", (data) => {
        console.log("Message from client:", data);

        // Send message back to frontend
        socket.emit("reply", "Hello from backend 👋");
    });

    // Disconnect
    socket.on("disconnect", () => {
        console.log("❌ User disconnected:", socket.id);
    });
});

// Start server
server.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});
