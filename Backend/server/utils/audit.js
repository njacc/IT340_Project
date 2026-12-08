'use strict';

const fs = require('fs');
const path = require('path');

const FILE = path.join('/var/log/graphic-scouts', 'auth.log');

function write(event, req, extra) {
  const rec = Object.assign({
    ts: new Date().toISOString(),
    event,
    ip: req.ip,
    ua: req.headers['user-agent'] || '-'
  }, extra || {});
  fs.appendFile(FILE, JSON.stringify(rec) + '\n', () => {});
}

module.exports = { write };
