const express=require("express");
const app=express();
const userModel=require("./models/user");

app.get("/",(req,res)=>{
    res.send("h");
});

app.get("/create",async (req,res)=>{
    let createdUser= await userModel.create({
        username:"jatin",
        age:22,
        password:"haha"
    })

    res.send(createdUser);
});

app.listen(3000);