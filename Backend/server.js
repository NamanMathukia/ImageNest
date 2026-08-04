const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = require("./src/app");
const connectDB = require("./src/db/db");

require("dotenv").config();

connectDB();

app.listen(process.env.PORT, () => {
    console.log(`Server is running on PORT ${process.env.PORT}`)
});
