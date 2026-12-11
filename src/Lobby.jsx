import React, { useEffect, useState } from 'react';
import './lobby.css';
import catalog from './gameCatalog.json';
import GamePlayer from './GamePlayer';
import GameLoading from './GameLoading';

const slides = ['Lucky Night Out', 'Lucky Stars', "Aladdin's Treasure", 'Super Wheels', 'Rich Piggies'];

export default function Lobby({ account, onLogout }) {
  const [loadingGame, setLoadingGame] = useState(null);
  const [activeGame, setActiveGame] = useState(null);
  const [slide, setSlide] = useState(0);
  const [category, setCategory] = useState('ALL');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [notice, setNotice] = useState('');
  useEffect(() => { const timer = setInterval(() => setSlide(s => (s + 1) % slides.length), 6000); return () => clearInterval(timer); }, []);
  const visible = catalog.filter(game => game.name.toLowerCase().includes(search.toLowerCase()) && (category === 'ALL' || category === game.category || category === 'FAVORITE' && favorites.includes(game.name)));
  function toggleFavorite(name) { setFavorites(items => items.includes(name) ? items.filter(item => item !== name) : [...items, name]); }
  if (loadingGame) return <GameLoading game={loadingGame} onBack={() => setLoadingGame(null)} onReady={() => { setActiveGame(loadingGame); setLoadingGame(null); }}/>;
  if (activeGame && [2284,2265].includes(activeGame.id)) return <GamePlayer game={activeGame} onBack={() => setActiveGame(null)}/>;
  if (activeGame) return <main className="game-unavailable" style={{backgroundImage: 'linear-gradient(#0009,#000c),url(' + (activeGame.loadingImage || '/assets/games/' + activeGame.id + '.png') + ')'}}><section><img src={activeGame.image} alt=""/><h1>{activeGame.name}</h1><p>Game preview loaded. Gameplay is coming soon.</p><button onClick={() => setActiveGame(null)}>Back to lobby</button></section></main>;
  return <div className="stars-lobby">
    <header className="stars-header"><div className="stars-header-inner"><a href="./" className="stars-wordmark"><img src="/assets/orion/logo.png" alt="ORION STARS"/></a><div className="stars-account"><button className="credit-button" onClick={() => setNotice('Your demo credit balance is 0.00.')}>₹ getCredit</button><div><span className="account-id">Welcome,ID:{account}⌄</span><small>Credit: 0.00</small></div><button className="logout-button" onClick={onLogout}>login out</button></div></div></header>
    <main className="stars-content">
      <section className={'night-banner slide-' + slide} aria-label="Featured games">
        <img className="original-banner" src={'/assets/orion/banner-' + [2213,2266,2196,2174,2777][slide] + '.png'} alt={slides[slide]}/>
        <button className="banner-play" onClick={() => setNotice(`${slides[slide]} preview — gameplay is coming soon.`)}>PLAY GAME</button>
        <button className="banner-arrow previous" aria-label="Previous banner" onClick={() => setSlide(s => (s + 4) % 5)}>‹</button><button className="banner-arrow next" aria-label="Next banner" onClick={() => setSlide(s => (s + 1) % 5)}>›</button>
        <div className="banner-dots">{slides.map((name, i) => <button key={name} aria-label={`Show ${name}`} aria-pressed={slide === i} className={slide === i ? 'selected' : ''} onClick={() => setSlide(i)}/>)}</div>
      </section>
      <section className="stars-jackpots" aria-label="Jackpots"><div className="jackpot-pair"><div className="grand"><strong><img src="/assets/orion/grand-label.png" alt="GRAND"/></strong><span>$1500.00</span></div><div className="major"><strong><img src="/assets/orion/major-label.png" alt="MAJOR"/></strong><span>$500.00</span></div></div><h1>★ JACKPOT ★</h1><div className="jackpot-pair"><div className="minor"><strong><img src="/assets/orion/minor-label.png" alt="MINOR"/></strong><span>$100.00</span></div><div className="mini"><strong><img src="/assets/orion/mini-label.png" alt="MINI"/></strong><span>$20.00</span></div></div></section>
      <nav className="stars-navigation" aria-label="Game categories"><div className="stars-tabs">{['ALL', 'FAVORITE', 'FISHING', 'REELS', 'OTHER', 'LINKS'].map(tab => <button key={tab} className={category === tab ? 'selected' : ''} onClick={() => setCategory(tab)}>{tab}</button>)}</div><label className="stars-search"><input aria-label="Find a game" placeholder="Find A Game" value={search} onChange={e => setSearch(e.target.value)}/><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="13" cy="13" r="10"/><path d="m21 21 9 9"/></svg></label></nav>
      {<div className="stars-game-grid">{visible.map(game => <article className="stars-game-card original-card" key={game.id}>
        <img loading="lazy" src={game.image} alt={game.name}/>
        <button className="card-open" onClick={() => setLoadingGame(game)} aria-label={`Play ${game.name}`}><span className="original-play-icon" aria-hidden="true">&#9654;</span><h2>{game.name}</h2></button>
        {game.badge && <img className="original-badge" src={`/assets/orion/${game.badge}.png`} alt={game.badge === 'hot' ? 'Hot' : 'New'}/>}
        <button className={'card-favorite' + (favorites.includes(game.name) ? ' is-favorite' : '')} aria-label={`Favorite ${game.name}`} aria-pressed={favorites.includes(game.name)} onClick={() => toggleFavorite(game.name)}><img src={`/assets/orion/${favorites.includes(game.name) ? 'favorited' : 'favorite'}.png`} alt=""/></button>
      </article>)}</div>}
      {!visible.length && <p className="lobby-empty">{category === 'FAVORITE' && !search ? 'Tap a star on a game to add it to your favorites.' : 'No games found.'}</p>}
      <footer className="stars-footer">ORION STARS <span>Frontend demo · Explore your next favorite</span></footer>
    </main>
    {notice && <div className="lobby-notice" role="status">{notice}<button aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}
  </div>;
}
