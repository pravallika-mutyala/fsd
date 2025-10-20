const express = require('express');
const session = require('express-session');
const app = express();

app.use(
  session({
    secret: 'lab',          // Secret key for signing session ID
    resave: false,          // Don’t save session if not modified
    saveUninitialized: true // Save new sessions
  })
);

app.get('/login', (req, res) => {
  req.session.username = 'Vikram';
  res.send('User logged in (Cookies + Sessions used)');
});

app.get('/profile', (req, res) => {
  if (req.session.username) {
    res.send(`Welcome ${req.session.username} (Cookies + Sessions)`);
  } else {
    res.send('Please login first (Cookies + Sessions)');
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.send('User logged out (Cookies + Sessions)');
  });
});

app.listen(3001, () => {
  console.log('🍪 Cookies+Sessions Server running at http://localhost:3001');
});
