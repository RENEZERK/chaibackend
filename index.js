import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const Port=4000
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
  res.send('hiteshdotcom');
});

app.get('/login', (req, res) => {
  res.send('<h1>Login Page</h1>');
});

app.get('/youtube', (req, res) => {
  res.send('<h2>Youtube Page</h2>');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

