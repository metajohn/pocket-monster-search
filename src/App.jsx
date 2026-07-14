import React, { useState, useEffect } from 'react';

export default function App() {
  const [pokemonName, setPokemonName] = useState('Pikachu');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // if input name is empty, reset to avoid trying to load data from a null object
    if (!pokemonName.trim()) {
      setPokemonData(null);
      setError(null);
      setLoading(false);
      return;
    }
    const controller = new AbortController();

    setLoading(true);about:blank#blocked
    setError(null);

    // 2. Fetch the data
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`, {
      signal: controller.signal, // Link the cancel token to this request
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('That Pokémon does not exist in our database!');
        }
        return response.json();
      })
      .then((data) => {
        setPokemonData(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          // Ignore aborted requests
          setError(err.message);
          setLoading(false);
          setPokemonData(null);
        }
      });
    return () => {
      controller.abort();
    };
  }, [pokemonName]); // subscribe this function to the name

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Pocket Monster Search</h1>

      <input
        type="text"
        placeholder="Type a pokemon name..."
        onChange={(e) => setPokemonName(e.target.value)}
        value={pokemonName}
      />

      {loading && <p>Scanning database...</p>}

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {pokemonData && !loading && !error && (
        <div style={{ marginTop: '20px' }}>
          <h2>{pokemonData.name.toUpperCase()}</h2>
          <img src={pokemonData.sprites.front_default} alt={pokemonData.name} />
          <p>Weight: {pokemonData.weight}</p>
        </div>
      )}
    </div>
  );
}
