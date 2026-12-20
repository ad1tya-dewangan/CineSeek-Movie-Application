/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react"
import Search from "./Components/Search.jsx"

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState(""); //state for search bar input
  const [errorMessage, setErrorMessage] = useState(""); //state for error message
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMovies = async () => {
    try{
      const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok){
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      if(data.Response === 'False'){
        setErrorMessage(data.Error || "Failed to fetch movies")
      }

    }catch(error){
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching movies. Please try again later")
    }
  }

  useEffect(() => {
    fetchMovies();
  }, [])
  
  return (
    <main>
        <div className="pattern"/>

        <div className="wrapper">
            <header>
                <img src="hero-img.png" alt="Hero Image" />
                <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without The Hassel</h1>
                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
                <h1>{searchTerm}</h1>
            </header>
            <section className="all-movies">
                <h2>All Movies</h2>
                {errorMessage && <p className="text-red-500">{errorMessage}</p>}
            </section>
        </div>
    </main>
  )
}

export default App
