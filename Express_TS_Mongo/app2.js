const express = require('express');
const app = express();

let username = ''; // Just a normal variable

app.get('/login', (req, res) => {
  username = 'Vikram';
  res.send('User logged in (No cookies used)');
});

app.get('/profile', (req, res) => {
  if (username) {
    res.send(`Welcome ${username} (No cookies)`);
  } else {
    res.send('Please login first (No cookies)');
  }
});

app.get('/logout', (req, res) => {
  username = '';
  res.send('User logged out (No cookies)');
});

app.listen(3000, () => {
  console.log('🚫 No-Cookies Server running at http://localhost:3000');
});
