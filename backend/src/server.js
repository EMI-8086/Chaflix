require('dotenv').config();
const express = require('express');
const cors = require('cors');
const movieRoute = require('./routes/movieRoute');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

app.use('/api/movies', movieRoute);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});