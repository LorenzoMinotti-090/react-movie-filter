import { useEffect, useState } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import movies from './movies'

function App() {

  const [genre, setGenre] = useState("");
  const [filteredArray, setFilteredArray] = useState(movies);
  const genres = [...new Set(movies.map((movie) => movie.genre))];

  useEffect(() => {

    if (genre === "") {
      setFilteredArray(movies);
      return;
    }

  
    const newArray = movies.filter((movie) => movie.genre === genre);
    setFilteredArray(newArray);

  },
    [genre]);
  return (
    <>
      <header>
        <h1>Film per tutti!</h1>
      </header>

      <main className="container py-5">

        <select
          className="form-select my-3"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
        >

          <option value="">Seleziona genere</option>
          {genres.map((genre, index) => (
            <option key={index} value={genre}>
              {genre}
            </option>
          ))}
        </select>


        {filteredArray.map((movie, index) => (
          <div key={index} className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">{movie.title}</h5>
              <p className="card-text">
                Genere: {movie.genre}
              </p>
            </div>
          </div>
        ))}

      </main>
    </>
  );
}

export default App;