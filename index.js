
const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


app.get('/', (req, res) => {
  res.send('Ini respon dari metode GET');
});


app.post('/post', (req, res) => {
  res.send('Ini respon dari metode POST');
});


app.put('/put', (req, res) => {
  res.send('Ini respon dari metode PUT');
});


app.patch('/patch', (req, res) => {
  res.send('Ini respon dari metode PATCH');
});


app.delete('/delete', (req, res) => {
  res.send('Ini respon dari metode DELETE');
});


app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
