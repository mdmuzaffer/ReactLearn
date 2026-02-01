import React from 'react'
import { Link } from 'react-router-dom';

function Items( { movie }) {
  return (
    <div>
        <img src={movie.Poster} alt={movie.Title} />
        <div className="movie-info">
          <h5>{movie.Title}</h5>
          <p>{movie.Year}</p>
          <span className="rating"><Link to={`/movie/${movie.imdbID}`}>View Details</Link></span>
        </div>
    </div>
  )
}

export default Items
