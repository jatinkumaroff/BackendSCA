const mongoose=require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/testingDB")

const userSchema=mongoose.Schema({
    username:String,
    password:String,
    age:Number,
    posts: Array
});

module.exports=mongoose.model("user",userSchema)