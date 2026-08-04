const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB(){
    await mongoose.connect(process.env.MONGODB_URI + "/" + process.env.DBNAME);

    console.log("DB connected");
}

module.exports = connectDB