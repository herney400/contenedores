const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Backend funcionando!');
});

app.get('/api/registro', (req, res) => {
  res.json({ status: 'OK', message: 'Backend listo' });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});