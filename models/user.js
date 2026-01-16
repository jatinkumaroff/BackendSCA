const Module = require('module');
const mongoose =require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/MiniProject1');


const userSchema= mongoose.Schema({
    username:String,
    email:String,
    name:String,
    password:String,
    age:Number,
    posts:[{
        type:mongoose.Schema.ObjectId, ref:"post" }]
})



module.exports = mongoose.model("user",userSchema);