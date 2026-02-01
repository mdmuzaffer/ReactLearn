import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Movie from './components/Movie';
import MovieDetails from './components/MovieDetails'

function App() {

  return (
     <Router>
      <Routes>
        <Route path="/" element={<Movie />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
     
  )
}

export default App
