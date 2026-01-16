const mongoose=require("mongoose");
// CREATING DATABASE
mongoose.connect(`mongodb://127.0.0.1:27017/mongopractice`)  
// 27017- PORT OF MONGO , // mongopractice => name of DB

// CREATING THE SCHEME FOR DB:
const userSchema =mongoose.Schema({
    name: String,
    username: String,
    email: String,
})


module.exports = mongoose.model("user",userSchema); 
 // => name of model, schema for model
// here we create a MODEL of the above schema(RHS) and then export it to be used in other files(LHS)
// we use routing for differnet CRUD operations, like :
//          /register for  C
//          /profile for   R
//          /edit for      U
//          /remove for    D