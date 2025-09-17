import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HeroBanner.css';

const HeroBanner = () => {
  const [movie, setMovie] = useState(null);
  const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchTrending = async () => {
      const res = await axios.get(`https://api.themoviedb.org/3/trending/movie/week`, {
        params: { api_key: TMDB_API_KEY }
      });
      const random = res.data.results[Math.floor(Math.random() * res.data.results.length)];
      setMovie(random);
    };
    fetchTrending();
  }, []);

  if (!movie) return null;

  return (
    <header
      className="hero-banner"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
      }}
    >
      <div className="hero-content">
        <h2 className="hero-title">{movie.title}</h2>
        <p className="hero-description">{movie.overview?.substring(0, 150)}...</p>
        <div className="hero-buttons">
          <button className="btn play">▶ Play</button>
          <button className="btn info">ℹ More Info</button>
        </div>
      </div>
      <div className="hero-fade-bottom" />
    </header>
  );
};

export default HeroBanner;
