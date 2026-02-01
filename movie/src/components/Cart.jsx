import React from 'react'
import Items from './Items'
function Cart({ movies }) {

   if (movies.length===0) {
    return <p>No movies found</p>;
  }

  return (
    <div>
       <div className="movie-grid">
          {movies.map((movie, index) => (
            <div className="movie-card" key={movie.imdbID}>
              <Items movie={movie} />
            </div>
         ))}
        </div> 
    </div>
  )
}

export default Cart
