import React, { useState, useEffect } from 'react';
import PokemonList from './components/PokemonList';
import PokemonDetail from './components/PokemonDetail';
import './App.css';

function App() {
  const [pokemonList, setPokemonList]     = useState([]);
  const [selected, setSelected]           = useState(null);
  const [loadingList, setLoadingList]     = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [listError, setListError]         = useState(null);
  const [detailError, setDetailError]     = useState(null);

  useEffect(() => {
    const fetchList = async () => {
      try {
        setLoadingList(true); setListError(null);
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPokemonList(data.results);
      } catch (err) {
        setListError('Failed to load Pokémon list. Check your connection.');
      } finally { setLoadingList(false); }
    };
    fetchList();
  }, []);

  const handleSelect = async (name) => {
    try {
      setLoadingDetail(true); setDetailError(null); setSelected(null);
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setSelected(data);
    } catch (err) {
      setDetailError(`Could not load details for "${name}".`);
    } finally { setLoadingDetail(false); }
  };

  const handleClose = () => { setSelected(null); setDetailError(null); };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="pokeball-icon">
            <div className="pokeball-top" /><div className="pokeball-middle" /><div className="pokeball-bottom" />
          </div>
          <h1 className="app-title">Pokédex</h1>
          <span className="app-subtitle">First Generation • 20 Pokémon</span>
        </div>
      </header>
      <main className="app-main">
        <section className="list-panel">
          <PokemonList list={pokemonList} loading={loadingList} error={listError} onSelect={handleSelect} selectedName={selected?.name} />
        </section>
        <section className="detail-panel">
          <PokemonDetail pokemon={selected} loading={loadingDetail} error={detailError} onClose={handleClose} />
        </section>
      </main>
    </div>
  );
}
export default App;
