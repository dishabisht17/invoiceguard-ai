require('dotenv').config();
const dns = require("dns");
dns.setServers(["8.8.8.8","8.8.4.4"]);
const app = require('./app');
const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");

const startServer = async() =>{
    await connectDB();
 app.listen(PORT,()=>console.log(`server listening on port ${PORT}`));
};
startServer();