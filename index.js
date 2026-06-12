const express = require("express");
const app = express();

require("dotenv").config();
require("./config/db");

const initializeSocket = require("./sockets/socket");

const PORT = process.env.PORT || 3000;

const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/calls", require("./routes/callRoutes"));

app.get("/test", (req, res) => {
  res.send("Eh Ehh Ehhh App is running perfectly!!!");
});

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Initialize Socket.IO
initializeSocket(server);