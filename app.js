const { log } = require('console');
const express = require('express');
const bcrypt=require('bcrypt');
const app= express();
const userModel= require('./models/user')
const postModel= require('./models/post')
const jwt= require('jsonwebtoken');
const cookieParser=require('cookie-parser');
app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());


app.get("/",(req,res)=>{
    res.render('index');
})


app.post("/register",async (req,res)=>{
    const {email,password,age,name,username} = req.body;
    // Checking if user is already present in DB
    let user= await userModel.findOne({email});
    if(user) return res.status(500).send("already registered");
    
    // Creating User
    bcrypt.genSalt(10,(err,salt)=>{
        // Generatiing hash for password
            bcrypt.hash(password,salt,async (err,hash)=>{
                 let user= await userModel.create({
                    username, age, email, name,
                    // saving the hash as pass in DB
                    password:hash 
                });
             // Keeping User Logged In
    let token= jwt.sign({email:email , userid: user._id}, "thisIsSecretKey") // takes vars and returns a tokoen
    res.cookie("token",token); //token is sent to browser
    res.render('index');
            })
    })
    

   
})


app.listen(3000);