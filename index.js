const express = require("express");
const app = express();
require("dotenv").config();
require("./config/db");
const PORT = process.env.PORT || 3000;

const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));   
app.use("/api/calls", require("./routes/callRoutes"));


app.get("/test", (req, res) => {
    res.send("Eh Ehh Ehhh App is running perfectly!!!");
})

app.listen(3000, () => {
    console.log(`Server is running on port ${PORT}`);
});