const express = require('express');
const router = express.Router();
const { fetchAndSaveMovie } = require('../services/movieService');

//GET /api/movies/search?title=Batman
router.get('/search', async (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({ error: 'El parámetro title es requerido' });
  }

  try {
    const movie = await fetchAndSaveMovie(title);
    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;