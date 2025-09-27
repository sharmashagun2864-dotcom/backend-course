require("dotenv").config()
const express = require('express'); //express , port, app these are some variables.
const app = express();
const port = 3000

app.get('/' , (req,res)=> { // get is the request , req and res these are the parameters, node req is the request and res is the response.
    res.end("Hello World");
})
app.get("/youtube", (req,res)=>{
    res.end("<h1>Backend Course</h2>");
})
app.listen(process.env.PORT, ()=>{     // ()=> this is the callback function.
    console.log(`Server running at http://localhost:3000`);
})