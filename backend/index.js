const express = require("express");
const app = express();

app.use(express.json());
const mongoose = require("mongoose");

const dotenv = require("dotenv");
dotenv.config();


const MONGO_URL = process.env.MONGODB_URL;
const port = process.env.PORT;














app.get("/", (req, res) => {
    res.json({
        message:"welcom rahul"
    })
})





const main = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("database connected!")
        const serverPort = port || 8000;
        app.listen(serverPort, ()=>{
            console.log(`server run on the ${port}`)
        })
        
    } catch (error) {
        console.log(`server not connected : ${error}`)
    }
}
main();


