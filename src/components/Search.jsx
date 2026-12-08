/* eslint-disable react/prop-types */
import { useState } from "react";

function Search({onSearch}) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if(city.trim() === "") return;
    onSearch(city);
  }

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        name="city"
        id="city-data"
        placeholder="search city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="button" onClick={handleSearch}>Search</button>
    </form>
  );
}

export default Search;