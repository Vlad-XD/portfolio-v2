const {projectList} = require('./server_assets/portfolioData');
const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const path = require('path');
const resumePath = "./server_assets/resume.pdf";
const cors = require("cors");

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