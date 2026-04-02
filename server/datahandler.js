const fs = require('fs');
const path = require('path');

const LOG_PATH = path.join(__dirname, 'log.csv');

function logRequest(req) {
    const agent    = req.headers['user-agent'].replace(/,/g,  '');
    const time     = new Date().toISOString();
    const method   = req.method;
    const resource = req.url;
    const version  = req.httpVersion;
    const status   = 200;

    const line = [agent, time, method, resource, version, status].join(',') + '\n';

    fs.appendFile(LOG_PATH, line, (err) => {
        if (err) console.error('Log write failed:', err);
    });
}


 //Passing the phone back to app.js
module.exports = logRequest;