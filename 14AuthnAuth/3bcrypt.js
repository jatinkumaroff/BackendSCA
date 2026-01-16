/* BCRYPT USAGE:
require it. then:

    ENCRYPT:
            bcrypt.genSalt(saltRounds, function(err, salt) {                       ---GENERATES SALT
                bcrypt.hash(myPlaintextPassword, salt, function(err, hash) {       ---GENERATES HASHED SALT+PASSWORD
                });
            }); 
        saltRounds: number of times salt mix matched
        hash: variable that gievs our hashed password 

    DECRYPT: 
            bcrypt.compare(plainTextPassword, hash, fucntion(err,result){           ---RESULT: true ya false
            })

*/
const bcrypt = require('bcrypt');
const express=require("express");
const app = express();
const path=require("path");


app.get("/",(req,res)=>{
    res.send("hle");
});


app.listen(3000);