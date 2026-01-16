// install cookie-parser
// we'll handle all the incoming form data from frontend here in backend

// SESSION:: connection 
// COOKIE::  browser sends "REQUEST+COOKIE" mostly for identificattion, kept saved on frontend

const express = require('express')
const app = express()
const port = 3000



// to fetch json and encoded data
app.use(express.json());
app.use(express.urlencoded({extende:true}));





app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
