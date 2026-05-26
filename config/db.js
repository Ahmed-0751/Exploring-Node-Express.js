const mongoose = require("mongoose");
require("dotenv").config();

class Database {
    constructor () {
        this.connect();
    }

    async connect () {
        try{
            await mongoose.connect(process.env.MONGO_URI);
            console.log("MongoDB connected successfully");
        } catch (e) {
            console.log("MongoDB connection error: ", e.message);
            process.exit(1);
        }
    }
}
module.exports = new Database;