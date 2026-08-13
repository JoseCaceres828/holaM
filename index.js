const express = require("express");

const app = express();
/*
app.get('/hello/:username', (req, res) => {
    
    res.send(`Hello ${req.params.username}`);
})


*/

//app.get('/add/:x/:y', (req, res) => {
  //  const {x, y} = req.params
    //res.send(`Result: ${ parseInt(x) + parseInt(y)}`);
  // res.send('Result: ${parseInt(x) + parseInt(y)}')
    
//})


//app.listen(3000);
//console.log("Server on port ${3000}");

app.get('/', (req, res)=> {
  res.send('hola mundo de los muundos otro mundo ma');
} );

app.listen(3000);
console.log("Server on port ${3000}");
