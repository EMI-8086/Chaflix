const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const fetchAndSaveMovie = async (title) => {
  try {
    const response = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${process.env.OMDB_API_KEY}`);
    const data = await response.json();

    if (data.Response === "False") throw new Error(`OMDb Error: ${data.Error}`);

    const movieRecord = {
      imdb_id: data.imdbID,
      title: data.Title,
      year: data.Year,
      type: data.Type,
      rated: data.Rated !== "N/A" ? data.Rated : null,
      released: data.Released !== "N/A" ? new Date(data.Released).toISOString() : null,
      runtime: data.Runtime,
      genre: data.Genre,
      director: data.Director,
      writer: data.Writer,
      actors: data.Actors,
      plot: data.Plot,
      language: data.Language,
      country: data.Country,
      awards: data.Awards,
      poster: data.Poster !== "N/A" ? data.Poster : null,
      metascore: data.Metascore !== "N/A" ? data.Metascore : null,
      imdb_rating: data.imdbRating !== "N/A" ? parseFloat(data.imdbRating) : null,
      imdb_votes: data.imdbVotes !== "N/A" ? data.imdbVotes : null
    };

    const { data: savedData, error } = await supabase
      .from('movies')
      .upsert(movieRecord)
      .select();

    if (error) throw new Error(`Supabase Error: ${error.message}`);
    return savedData[0];

  } catch (error) {
    throw error;
  }
};

module.exports = { fetchAndSaveMovie };