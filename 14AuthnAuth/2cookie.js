const cookieParser= require("cookie-parser");
const express=require("express");
const app = express();
const path=require("path");
app.use(cookieParser());

// SETTING COOOKIES: res.cookie("key":"value");
app.get("/",(req,res)=>{
    res.cookie("basic","cookie");
    res.send("hle");
    console.log(req.cookies);
});

/* once a cookie is set, it sticks to the site and travels thru routes,until data cleared 
   we can access these cookie by:
    1. npm i cookie-parser
    2. const cookieParser= require("cookie-parser");
    2. app.use(cookieParser());
    3. req.cookies
*/

app.listen(3000);