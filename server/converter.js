const fs = require('fs');
const { parse } = require('csv-parse/sync');  // sync version, simpler for this use case
const path = require('path');

const LOG_PATH = path.join(__dirname, 'log.csv');


function csvconverter(req){
    //telling the file parser to read our log.csv file
 const raw = fs.readFileSync(LOG_PATH, 'utf8');
 //returning parsed data to whoever called it (columns: true) tells parser to turn row 0 into keys
 const result = parse(raw,  {columns: ['Agent', 'Time', 'Method', 'Resource', 'Version', 'Status']
});
 console.log("First parsed row:", result[0]);
 return result;

}



//Phone passing back to app.js
module.exports = csvconverter