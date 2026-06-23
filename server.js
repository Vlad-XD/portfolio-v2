const {projectList} = require('./server_assets/portfolioData');
const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const path = require('path');
const resumePath = "./server_assets/resume.pdf";
const cors = require("cors");
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 attempts per window
  message: 'Too many login attempts, please try again later.',
});

app.use(express.urlencoded({ extended: false }));

app.use(cookieParser());

// Check if user has password link
app.get(`/${process.env.PASSWORD}`, (req, res) => {
  res.cookie('auth', process.env.AUTH_TOKEN, { httpOnly: true });
  res.redirect('/');
});

// Auth middleware
app.use((req, res, next) => {
  if (
    req.path === '/login' ||
    req.cookies.auth === process.env.AUTH_TOKEN ||
    req.path.endsWith('.css') ||
    req.path.endsWith('.woff2') ||
    req.path.endsWith('.ico') ||
    req.path.endsWith('.webmanifest') ||
    req.path.startsWith('/assets/favicon/')
  ) {
    return next();
  }
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  if (req.cookies.auth === process.env.AUTH_TOKEN) {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'dist', 'login.html'));
});

// Login route
app.post('/login', loginLimiter, (req, res) => {
  const { password } = req.body;
  if (password === process.env.PASSWORD) {
    res.cookie('auth', process.env.AUTH_TOKEN, { httpOnly: true });
    return res.redirect('/');
  }
  res.redirect('/login');
});

// Serve webpack build
app.use(express.static(path.join(__dirname, 'dist')));

// utilized to allow server to serve fetch requests from my portfolio
app.use(cors());

app.get('/projectList', (req, res) => {
  res.status(200).json(projectList);
})

// Catch-all: serve index.html for any unmatched routes
app.use((req, res) => {
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Portfolio Server running on port ${port}`);
})