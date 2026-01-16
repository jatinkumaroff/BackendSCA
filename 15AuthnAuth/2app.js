const cookieParser = require("cookie-parser");
const express=require("express");
const app=express();
const path=require("path");
const cookieParser1=require("cookie-parser");
const userModel = require("./models/user")


app.set("view engine","ejs")
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieParser1());

app.get("/",(req,res)=>{
    res.render("index");
});

app.post("/create",async (req,res)=>{
    let {username,email,password,age}=req.body;
    let createdUser= await userModel.create({
        username:username,
        email:email,
        password:password,
        age:age
    });
    res.send(createdUser); 
});

app.get('/read',async (req,res)=>{
    let allUsers= await userModel.find();
    res.send(allUsers);
})

app.listen(3000);