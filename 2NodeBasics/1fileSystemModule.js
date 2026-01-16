const { error } = require("node:console");
const fs= require("node:fs");


// fs.writeFile("hello.txt", "this is a file written using node" , function(err){
//     if(err)console.log(err);
//     else console.log("done");
// });
// fs.copyFile("hello.txt", "h.txt" , function(err){
//     if(err)console.log(err);
//     else console.log("done");
// });
// fs.rename("h.txt", "h2.txt" , function(err){
//     if(err)console.log(err.message);
//     else console.log("done");
// });
fs.rename("script.js","fileSystemModule.js",function(err){
    if(err) console.log(err);
    else console.log("done");
    
});

// similarly copyFile takes param: {old location} ,{new location} , {callback}  : 
// old location and new locationn , then file copies with the given names

// UNLINK => SAME AS ABOVE, JUST DELETE FILES: Takes two param; name and callback