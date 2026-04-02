const express = require('express');
const fs = require('fs');
const app = express();
const datahandler = require('./datahandler');
const csvconverter = require('./converter')



app.use((req, res, next) => {
// datahandler.js pass, error logging
try{
console.log("Logging request", req);
datahandler(req)
} catch (err){console.error('Middleware logging error:', err)}
next()
});

app.get('/', (req, res) => {
// health check 200, 
res.status(200).send("Server is healthy")
});

app.get('/logs', (req, res) => {
// pass to coverter.js
try{
    console.log('Grabbing logs');
    csvconverter(req)
    res.status(200).json(csvconverter())
} catch (err){console.error("Converter conversion error:", err)}
});

module.exports = app;
