import React from "react";
import { useNavigate } from "react-router-dom";

const MovieList = ({ movies }) => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="movie-row">
      {movies.map((movie, index) => (
        <div
          className="movie-card"
          key={index}
          onClick={() => handleClick(movie.id)} 
        >
          <img
            src={movie.poster_path 
              ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` 
              : 'https://via.placeholder.com/200x300?text=No+Image'}
            alt={movie.title} 
            
          />
        </div>
      ))}
    </div>
  );
};

export default MovieList;

