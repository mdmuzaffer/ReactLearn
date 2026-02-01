import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Movie from './Movie';

function MovieDetails() {
const { id } = useParams();
const [movie, setMovie] = useState(null);

const fetMovie = async() =>{
    const res = await fetch(`https://www.omdbapi.com/?apikey=3e606296&i=${id}`);
    const data = await res.json();
    setMovie(data);
    console.log(" details page ", data)
}

useEffect(()=>{
    fetMovie();
},[id]);

if (!movie) {
    return <p>Loading...</p>;
  }

  return (
    <div className="cartDetails">
         <Link to="/">Back Home</Link>
        <img src={movie.Poster} alt={movie.Title} />
        <div className="movie-info">
          <h3>Title: {movie.Title}</h3>
          <p>Description: {movie.Plot}</p>
          <p>Language: {movie.Language}</p>
          <p>Year: {movie.Year}</p>
          <p>Country: {movie.Country}</p>
          <p>Director: {movie.Director}</p>
          <p>BoxOffice: {movie.BoxOffice}</p>
          <span className="rating">Rating: {movie.imdbRating}</span>
        </div>
    </div>
  )
}

export default MovieDetails
