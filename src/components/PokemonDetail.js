import React from 'react';
import './PokemonDetail.css';

const STAT_LABELS = { hp:'HP', attack:'ATK', defense:'DEF', 'special-attack':'SP.ATK', 'special-defense':'SP.DEF', speed:'SPD' };
const STAT_COLORS = { hp:'#ff6b6b', attack:'#ff9f43', defense:'#48dbfb', 'special-attack':'#ff6b9d', 'special-defense':'#54a0ff', speed:'#5f27cd' };

function StatBar({ name, value }) {
  const pct = Math.min((value/200)*100, 100);
  return (
    <div className="stat-row">
      <span className="stat-label">{STAT_LABELS[name] || name}</span>
      <span className="stat-value">{value}</span>
      <div className="stat-track">
        <div className="stat-fill" style={{'--w':`${pct}%`, background: STAT_COLORS[name]||'#aaa'}} />
      </div>
    </div>
  );
}

function TypeBadge({ type }) {
  return <span className="type-badge" style={{background:`var(--type-${type},#666)`}}>{type}</span>;
}

function PokemonDetail({ pokemon, loading, error, onClose }) {
  if (loading) return (
    <div className="detail-card">
      <div className="detail-loading"><div className="pokeball-spinner"/><p>Loading…</p></div>
    </div>
  );
  if (error) return (
    <div className="detail-card detail-card--error">
      <span className="error-icon">⚠️</span><p>{error}</p>
    </div>
  );
  if (!pokemon) return (
    <div className="detail-card detail-card--empty">
      <div className="detail-empty">
        <div className="empty-ball">
          <div className="empty-ball-top"/><div className="empty-ball-mid"/>
          <div className="empty-ball-btn"/><div className="empty-ball-bottom"/>
        </div>
        <p className="empty-text">Select a Pokémon to view its details</p>
      </div>
    </div>
  );

  const { id, name, sprites, types, abilities, stats } = pokemon;
  const imageUrl = sprites?.other?.['official-artwork']?.front_default || sprites?.front_default || null;
  const primaryType = types?.[0]?.type?.name || 'normal';

  return (
    <div className="detail-card" style={{'--accent':`var(--type-${primaryType},#aaa)`}}>
      <div className="detail-accent-bar"/>
      <div className="detail-header">
        <div className="detail-header-text">
          <span className="detail-id">#{String(id).padStart(3,'0')}</span>
          <h2 className="detail-name">{name}</h2>
          <div className="detail-types">
            {types.map(({type}) => <TypeBadge key={type.name} type={type.name}/>)}
          </div>
        </div>
        <div className="detail-sprite-wrap">
          {imageUrl ? <img src={imageUrl} alt={name} className="detail-sprite"/> : <div className="detail-sprite-missing">?</div>}
        </div>
      </div>
      <section className="detail-section">
        <h3 className="section-title">Abilities</h3>
        <div className="abilities-grid">
          {abilities.map(({ability, is_hidden}) => (
            <div key={ability.name} className={`ability-chip ${is_hidden?'ability-chip--hidden':''}`}>
              {ability.name.replace(/-/g,' ')}
              {is_hidden && <span className="hidden-label">hidden</span>}
            </div>
          ))}
        </div>
      </section>
      <section className="detail-section">
        <h3 className="section-title">Base Stats</h3>
        <div className="stats-list">
          {stats.map(({stat, base_stat}) => <StatBar key={stat.name} name={stat.name} value={base_stat}/>)}
        </div>
      </section>
    </div>
  );
}
export default PokemonDetail;
