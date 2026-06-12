const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

function initializeSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("No token provided"));
      }

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      socket.userId = decoded.id;

      next();
    } catch (error) {
      next(new Error("Unauthorized"));
    }
  });

  const onlineUsers = new Map();

    io.on("connection", (socket) => {
    onlineUsers.set(socket.userId, socket.id);

    console.log(`User ${socket.userId} connected`);

    socket.on("disconnect", () => {
        onlineUsers.delete(socket.userId);
        console.log(`User ${socket.userId} disconnected`);
    });
    });

  return io;
}

module.exports = initializeSocket;