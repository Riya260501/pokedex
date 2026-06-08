import React from 'react';
import './PokemonList.css';

const getIdFromUrl = (url) => { const p = url.replace(/\/$/, '').split('/'); return p[p.length-1]; };
const getSpriteUrl = (id) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

function PokemonList({ list, loading, error, onSelect, selectedName }) {
  if (loading) return (
    <div className="list-container">
      <div className="list-loading"><div className="pokeball-spinner" /><p>Loading Pokédex…</p></div>
    </div>
  );
  if (error) return (
    <div className="list-container">
      <div className="list-error"><span className="error-icon">⚠️</span><p>{error}</p><small>Try refreshing.</small></div>
    </div>
  );
  return (
    <div className="list-container">
      <h2 className="list-heading">Select a Pokémon</h2>
      <ul className="pokemon-list">
        {list.map(({ name, url }) => {
          const id = getIdFromUrl(url);
          const isActive = name === selectedName;
          return (
            <li key={name}>
              <button className={`pokemon-card ${isActive ? 'pokemon-card--active' : ''}`} onClick={() => onSelect(name)}>
                <img src={getSpriteUrl(id)} alt={name} className="card-sprite" loading="lazy" />
                <div className="card-info">
                  <span className="card-id">#{id.toString().padStart(3,'0')}</span>
                  <span className="card-name">{name}</span>
                </div>
                <span className="card-arrow">›</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default PokemonList;
