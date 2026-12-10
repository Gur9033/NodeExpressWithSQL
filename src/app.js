const express = require("express"); 
const studentRoutes = require("./routes/studentRoutes"); 
const app = express(); 

app.use(express.json()); 
app.use("/students", studentRoutes); 
app.get("/", (req, res) => { 
    res.json({
        message: "Node + Express + MySQL API is running" 
    }); 
}); 

app.listen(3000, () => { 
    console.log("Server running on port 3000"); 
}); 