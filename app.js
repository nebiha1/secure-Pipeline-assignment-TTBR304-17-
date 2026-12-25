const express = require('express');
const app = express(); // nosemgrep (CSRF rule: this app has no forms or sessions)

app.get('/greet', (req, res) => {
  res.json({ message: 'Hello', name: String(req.query.name || '') });
});

app.listen(3000);
