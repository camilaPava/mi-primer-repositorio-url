const express = require ('express');
const app = express();
const port = 300;

app.get('/', (req, res)=>{
    res.send ('Hola mundo desde mi primera API en Node.js!');

});

app.listen(port, ()=>{
    console.log(`API escuchando edn http://localhost:${port}`);
});