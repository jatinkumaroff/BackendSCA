
const mongoose =require('mongoose');


const postSchema= mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user"},
    date:{
        type:Date,
        default:Date.now},
    content: String,
    // ARRAY OF LIKES: contains user id of all who liked
    likes:[
        {type:mongoose.Schema.Types.ObjectId,
        ref:"user"}
    ]
})

module.exports = mongoose.model("post",postSchema);