// first install express, then run the below copied code from express site as it is:
const express = require('express')
const app = express()
// upar, app me express package ki sari powers aa gayi
const port = 3000

// below: app.get(route ie "/" , requestHandler ie a function(req,res))  :: requestHandler is a MIDDLEWARE  

// THIS IS ROUTING:::::
app.get("/", (req, res) => {
  res.send('Hello World!')
})
app.get("/new", (req, res) => {
  res.send('NEWWWW')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


// TO PREVENET RESTARTING THE SERVER, USE NODEMON:
// INSTALL NODEMON -G => globally. ,then run using : nodemon script.js /or/ npx nodemon script.js