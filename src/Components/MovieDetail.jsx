import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);

  const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}`, {
        params: { api_key: TMDB_API_KEY }
      })
      .then((res) => setMovie(res.data))
      .catch(() => setMovie(null));

    axios
      .get(`https://api.themoviedb.org/3/movie/${id}/videos`, {
        params: { api_key: TMDB_API_KEY }
      })
      .then((res) => {
        const trailer = res.data.results.find(
          (vid) => vid.site === 'YouTube' && vid.type === 'Trailer'
        );
        if (trailer) setTrailerKey(trailer.key);
      })
      .catch((err) => console.error('Failed to load trailer:', err));

    axios
      .get(`https://api.themoviedb.org/3/movie/${id}/similar`, {
        params: { api_key: TMDB_API_KEY }
      })
      .then((res) => setSimilarMovies(res.data.results))
      .catch((err) => console.error('Failed to load similar movies:', err));
  }, [id]);

  const addToMyList = (movie) => {
    const existing = JSON.parse(localStorage.getItem('movies')) || [];
    const isAlreadyAdded = existing.some((m) => m.id === movie.id);

    if (!isAlreadyAdded) {
      const updated = [...existing, movie];
      localStorage.setItem('movies', JSON.stringify(updated));
      alert(`${movie.title} added to My List`);
    } else {
      alert('This movie is already in your list.');
    }
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <div >
      <Link to="/" className='button'>&larr;  Back to Search</Link>

      <div className="card">


        <div className="card_left">
        {trailerKey ? (
          <div className='video-wrap'>
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title="Movie Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <p>Nothing to show</p>
        )}
        </div>

        <div className="card_right">
          <h1>
            {movie.title} ({movie.release_date?.split('-')[0]})
          </h1>
          <div className="card_right__details">
            <ul>
              <li>
                <strong>Genre:</strong>{' '}
                {movie.genres.map((g) => g.name).join(', ')}
              </li>
              <li>
                <strong>Runtime:</strong> {movie.runtime} minutes
              </li>
            </ul>
          </div>
          <div className="card_right__review">
            <p>{movie.overview}</p>
            <p>
              <strong>TMDb Rating:</strong> {movie.vote_average}
            </p>
            <button onClick={() => addToMyList(movie)}>+ Add to My List</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
