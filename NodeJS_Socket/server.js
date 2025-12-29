const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve files from /public folder
app.use(express.static("public"));

const users = new Set();

io.on("connection", (socket) => {
  console.log("A user connected");

  // handle join
  socket.on("join", (userName) => {
    if (!userName) return; // ✅ FIX 1: prevent null usernames

    users.add(userName);
    socket.userName = userName;

    // broadcast to all
    io.emit("userJoined", userName);

    // send updated list
    io.emit("userList", Array.from(users));
  });

  // handle chat messages
  socket.on("chatMessage", (message) => {
    // ✅ FIX 2: use message.userName and message.text consistently
    io.emit("chatMessage", message);
  });

  // handle disconnect
  socket.on("disconnect", () => {
    if (socket.userName) {
      users.delete(socket.userName);

      io.emit("userList", Array.from(users));
      io.emit("userLeft", socket.userName);
    }
    console.log("A user disconnected");
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
