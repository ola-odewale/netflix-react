import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieList from './MovieList';
import MovieListHeading from './MovieListHeading';
import SearchBox from './SearchBox';
import '../App.css';
import HeroBanner from './HeroBanner';

const MovieListPage = () => {

  const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  const [movies, setMovies] = useState(null);

  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const [genres, setGenres] = useState([]);       
  const [selectedGenre, setSelectedGenre] = useState(null); 
  const [genreMovies, setGenreMovies] = useState([]);
  
  const[previewMovies, setPreviewMovies] = useState([]);
  const[previewCMovies, setPreviewCMovies] = useState([]);

  const [myList, setMyList] = useState(() => {
    const saved = localStorage.getItem('movies');
    const startingValue = JSON.parse(saved);
    return startingValue || '';
  })

  
  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/genre/movie/list`, {
        params: { api_key: TMDB_API_KEY }
      })
      .then(res => setGenres(res.data.genres))
      .catch(err => console.error('Failed to fetch genres:', err));
  }, []);

  useEffect(() =>{
    axios
      .get('https://api.themoviedb.org/3/movie/popular',{
        params: {
          api_key: TMDB_API_KEY,
          language: 'en-us',
          page: 1
        }
      })
      .then(res => setPreviewMovies(res.data.results))
      .catch(err => console.error('falied to show movies', err));
  },[]);
  
   useEffect(() =>{
    axios
      .get('https://api.themoviedb.org/3/discover/movie',{
        params: {
          api_key: TMDB_API_KEY,
          with_genres: 35,
          language: 'en-us',
          sort_by: 'popularity.desc',
          page: 1
        }
      })
      .then(res => setPreviewCMovies(res.data.results))
      .catch(err => console.error('falied to show movies', err));
  },[]);

  useEffect(() => {
    if (selectedGenre) {
      fetchGenreMovies(selectedGenre.id);
    }
  }, [selectedGenre]);

  const fetchGenreMovies = (genreId) => {
    axios
      .get(`https://api.themoviedb.org/3/discover/movie`, {
        params: {
          api_key: TMDB_API_KEY,
          with_genres: genreId,
          sort_by: 'popularity.desc'
        }
      })
      .then(res => setGenreMovies(res.data.results))
      .catch(err => {
        console.error('Error fetching genre movies:', err);
        setGenreMovies([]);
      });
  };

  const getMovie = () => {
    if (!title.trim()) return;

    axios
      .get(`https://api.themoviedb.org/3/search/movie`, {
        params: {
          api_key: TMDB_API_KEY,
          query: title
        }
      })
      .then((response) => {
        if (response.data.results.length === 0) {
          setMovies(null);
          setError('No results found.');
        } else {
          setMovies({ Search: response.data.results });
          setError('');
        }
      })
      .catch(() => {
        setMovies(null);
        setError('Something went wrong.');
      });
  };

  return (
    <div className="container-fluid movie-app">
      <div className="header">
        <MovieListHeading heading="FAKEFLIX" />
      </div>

      <div>
        <HeroBanner />
      </div>

      <div>
        <SearchBox title={title} setTitle={setTitle} onSearch={getMovie} />
      </div>

      {error && <p style={{ color: 'red', paddingLeft: '1rem' }}>{error}</p>}

      <div className="row">
        <MovieList movies={movies ? movies.Search : []} />
      </div>

      
      <div className="genre-buttons" style={{ padding: '1rem 0' }}>
        <h3>Browse by Genre</h3>
        {genres.map(genre => (
          <button
            key={genre.id}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre.name}
          </button>
        ))}
      </div>


      
      {selectedGenre && (
        <div>
          <h2>{selectedGenre.name} Movies</h2>
          <div className="movie-row">
            {genreMovies.length === 0 ? (
              <p>No movies found for this genre.</p>
            ) : (
              genreMovies.map((movie) => (
                <div key={movie.id} className="movie-card">
                  <img
                    src={movie.poster_path? `https://image.tmdb.org/t/p/w200${movie.poster_path}`: 'https://via.placeholder.com/200x300?text=No+Image'}
                    alt={movie.title}
                    width="100"
                    onClick={() => window.location.href = `/movie/${movie.id}`}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <div>
        <h2>My List</h2>
        <div className="movie-row">
        {myList.length === 0 ? (
          <p>No movies added yet.</p>) :
           (
            myList.map(movie => (
            <div className="movie-card" key={movie.id}>
            <img src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`: 'https://via.placeholder.com/200x300?text=No+Image'}
                alt={movie.title}
                width="100"
                onClick={() => window.location.href = `/movie/${movie.id}`}
              />
            </div>
          ))
          )}
        </div>
      </div>

      <div>
        <h2>Popular Movies</h2>
        <div className="movie-row">
          {previewMovies.map(movie => (
            <div key={movie.id} className="movie-card">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`: 'https://via.placeholder.com/200x300?text=No+Image'}
                alt={movie.title}
                width="100"
                onClick={() => window.location.href = `/movie/${movie.id}`}
              />
            </div>
          ))}
        </div>

      </div>
      <div>
        <h2>Comedy Movies</h2>
        <div className="movie-row">
          {previewCMovies.map(movie => (
            <div key={movie.id} className="movie-card">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`: 'https://via.placeholder.com/200x300?text=No+Image'}
                alt={movie.title}
                width="100"
                onClick={() => window.location.href = `/movie/${movie.id}`}
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default MovieListPage;