import { useState } from 'react'

import './App.css'


// api key = 78da8efe
const omdb_key = "78da8efe";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [emptyBar, setEmptyBar] = useState(true);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchMovies = async () => {
    if (!searchTerm) {
      setEmptyBar(true);
      return;
    };
    setError(false);
    setLoading(true);
    console.log("Fetching:", searchTerm);
    // We'll add fetch logic next
    const url = `http://www.omdbapi.com/?apikey=${omdb_key}&s=${searchTerm}&type=movie`;
    try {
      let response = await fetch(url);
      if(!response.ok) {
        throw new Error("response status: " + response.status);
      }
      let moviesJSON = await response.json();
      setLoading(false);

      if (moviesJSON.Response == "False") {
        setMovies([]);
      }
      else {
        setMovies(moviesJSON["Search"].map((movie, index) => 
        ({
        title: movie.Title, year: movie.Year, poster: movie.Poster
        })
        ));
      }
      if (emptyBar)
        setEmptyBar(false);

    }
    catch (e) {
      // future figure out what type of error 
      setError(true);
      setLoading(false);
    }

    // I want to return the list of movies as an array of objects in the format [{title, year, poster-url}]
    
  }

  let results;
  if (emptyBar) {
    results = "Enter a Search Query";
  }
  else if (error) {
    results = "Sorry! There was an error";
  }
  else if (movies.length == 0) results = "Results could not be found: Try a different query";
  else {
    results = movies.map((movie, index) => 
      (<li key={index} className="movie-item">
        <img src={movie.poster} alt="" className="poster"/>
        <p>
        <div className="title">
          {movie.title}
        </div> 
        <div className="year">
          Year: {movie.year}
        </div>
        </p>
        
      </li>));
  }
  return (
    <>
    <div className="cont">
      <h1 className="header">Movie Search</h1>
      <div className="searching-things">
        <input type="text" placeholder="movie" id="input" onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => {if(e.key == "Enter") searchMovies()}}/>
        <button id="search-button" onClick={searchMovies}>
          Go
        </button>
      </div>
      {loading && <p>Loading</p>}
      <ul className="movie-list">
        {results}
      </ul>
    </div>
    </>
  )
}

export default App;
