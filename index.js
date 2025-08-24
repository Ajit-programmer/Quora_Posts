const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.use(express.urlencoded({extended: true}));

let posts = [
    {
        username : "Ajit Gupta",
        content : "I love coding :(",
    },
    {
        username : "Pruthviraj Ghatul",
        content : "I love Marathi :)",
    },
    {
        username : "Apna College",
        content : "Money Making",
    },
];

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));

app.use(express.static(path.join(__dirname , "public")));
app.listen(port , () => {
    console.log("Listening to port : 8080");
})

app.get("/" , (req,res)=> {
    res.send("Serving working well!!!");
})

app.get("/posts" , (req,res)=> {
    //res.send("Serving working well!!!");
    res.render("index.ejs" , {posts})
})