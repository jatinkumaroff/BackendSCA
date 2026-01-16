const express = require("express");
const app= express();

// GETTING THE EXPORTED MODEL FROM usermodel.js file
const userModel= require("./2usermodel");  //=> imported the model


app.get("/",function(req,res){
    res.send("ITS WORKING");
});

// THIS IS CREATING A NEW USER with following details                ---- create
app.get("/create", async (req,res) => {
    let createduser = await userModel.create({
        name: "name1",
        username: "username",
        email: "email3"
    })
    
    res.send(createduser);
});

// Ḷooking for a  user with the match and then updating its values   ---- findOneAndUpdate
app.get("/update", async (req,res)=>{
    let updateduser = await userModel.findOneAndUpdate({username : "username"}, {name : "jatin"}, {new : true}); 
     //INSIDE=> {FIND ONE condition},{UPDATE}.{new:true}
     res.send(updateduser);
});

// READ. 2 TYPE:  
//      -ALL                                                         ---- find-reads all, can give condition too 
//      -SINGLE                                                      ---- findOne - gives first matching or NULL
app.get("/read",async (req,res)=>{
    let allUsers= await userModel.find();
    res.send(allUsers);
});
// IMP: CONDITIONS ARE ALWAYS PASSED AS OBJECTS
// *****IMPORTANT******: this is used for variables in route: const {matchUsername}=req.params;
app.get("/read/:matchUsername",async (req,res)=>{
    const {matchUsername}=req.params;
    let matchUsers= await userModel.find({username:matchUsername});
    res.send(matchUsers);
});

// DELETE: findOneAndDelete
app.get("/delete/:matchUsername",async (req,res)=>{
    const {matchUsername}=req.params;
    let matchUsers= await userModel.findOneAndDelete({username:matchUsername});
    res.send(matchUsers);
});


app.listen(3000);