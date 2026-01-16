// jab bhi server request acceppt karta hai, waha se route tak phonchne ke bich me agar request ko rokte ho aur kuch perform karte ho
// IDEALLY WE THINK : REQUEST -> ROUTE ->RESPONSE
// ACTUALLY HAPPENS : REQUEST -> MIDDLEWARE -> ROUTE -> RESPONSE

const express = require('express')
const app = express()
const port = 3000

// 2 WAYS TO ADD MIDDLEWARE:
//  FIRST USING app.use(function)->param:function->param: req,res,next
// this runs before every request:

app.use(function (req, res, next) {
    console.log("middleware chalaa");
    next();// this means my work is done, request ko aage forward krde OTHERWISE:: GULLA GHUMTA RAHEGA
});
 
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


// DO OTHER WAY OF WRITING MIDDLEWARE BY SELF

// DO ERROR HANDLERS TOO, : COPY PASTE DEFAULT ERROR HANDLER
// JIS BHI ROUTE ME DALNA HO ERROR HANDLER: req,res ke bad : next bhi dal do and return next()
// something something....