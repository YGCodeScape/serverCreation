const express = require("express")  // require express js on server file

const app = express() // create an instance of express js

app.get('/', (req, res)=> {  // create a get request on home page and send response to browser
    res.send("welcome yash")
})

app.get('/about', (req, res) => {
    res.send("about me")
})
app.get('/contact', (req, res) => {
    res.send("contact me on instagram")
})
app.get('/footer', (req,res)=> {
    res.send("footer is here")
})

app.listen(3000) // start server on 3000 port  write node server.js on terminal to run server on Browser
// create server run it using npx nodemon server.js, so no need to reload the server nodemon will do it for you.
