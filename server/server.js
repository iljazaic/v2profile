const { count } = require('console');
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.static(__dirname.replace('server', 'resources')));
app.use(express.static(__dirname.replace('server', 'resources')));


app.get('/', (req,res)=>{
    res.sendFile(__dirname.replace('server', 'public')+"/index.html");
})

app.listen(3000, () => {
    console.log("user connected");
})
