import React from 'react'
import Search from './Search';
import Cart from './Cart'
import { useState, useEffect , useRef} from 'react';

function Movie() {
const [movies, SetMovies] = useState([]);
const [loading, setloading] =useState(false);
const inptRef = useRef();

    const featchMovie = async(query) =>{
      setloading(true);
      const res = await fetch(`https://www.omdbapi.com/?apikey=3e606296&s=${query}`);
      const data = await res.json();
      SetMovies(data.Search ||[]);
      setloading(false);
    }

 useEffect(()=>{
    featchMovie("War");
 },[]);

  const submitHandale = (e) =>{
    e.preventDefault();
    const query = inptRef.current.value.trim();
    if(query) featchMovie(query)

  }
  return (
    <div>
       <div className="movie-container">
        <h1 className="title">🎬 Movie Explorer</h1>
        <form onSubmit={submitHandale}>
          <div class="search-bar">
             <input ref={inptRef} type="text" className="search-input" placeholder="Search movies..." />
             <button type='submit'>Search</button>
          </div>
        </form>
        {loading ? <p>Loading ...</p>:<Cart movies={movies}/>}
        
      </div>
    </div>
  )
}

export default Movie
