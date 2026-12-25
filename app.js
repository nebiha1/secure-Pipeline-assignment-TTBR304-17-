const express = require('express');
const { exec } = require('child_process');
const app = express(); // nosemgrep (CSRF rule: this app has no forms or sessions)

app.get('/greet', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, out) => res.send(out));
});

app.listen(3000);