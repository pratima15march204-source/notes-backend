require("dotenv").config();
const express = require("express");
const connectDB = require("./configs/note.db");
const noteRoutes = require("./routes/note.route");
const logger = require("./middlewares/note.middleware");
const errorHandler = require("./middlewares/error.middleware");


const app = express();

connectDB();

app.use(express.json());
app.use(logger);

app.use("/api/notes", noteRoutes);
app.use(errorHandler);

app.get("/",(req,res) =>{
    res.send("welcome to backend node");
    
});



app.listen(4000, () => {
    console.log("Server is running on port 4000");
});