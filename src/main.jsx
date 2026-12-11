import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Lobby from './Lobby';

const games = [ ['🐅', 'TIGER KING'], ['🐉', 'DRAGON WORLD'], ['💎', 'DIAMOND RUSH'], ['🦁', 'GOLDEN LION'], ['🧜‍♀️', 'OCEAN MAGIC'], ['🍒', 'LUCKY SEVENS'] ];

function App() {
  const [viewport, setViewport] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  useEffect(() => {
    const resize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  const [account, setAccount] = useState(() => localStorage.getItem('orin-account') || '');
  const [password, setPassword] = useState('');
  const [registering, setRegistering] = useState(false);
  const [registrationNotice, setRegistrationNotice] = useState('');
  const [remember, setRemember] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  useEffect(() => {
    if (loggedIn) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [loggedIn]);
  const dialogWidth = viewport.width <= 480 ? 380 : 840;
  const dialogHeight = viewport.width <= 480 ? 520 : 560;
  const dialogScale = Math.min(0.88, (viewport.width - 24) / dialogWidth, (viewport.height - 32) / dialogHeight);
  const [tab, setTab] = useState('ALL');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [favorites, setFavorites] = useState([]);
  function login(event) {
    event.preventDefault();
    if (registering) {
      setAccount(account.trim());
      setPassword('');
      setRegistering(false);
      setRegistrationNotice('Registration complete for this demo. You can now log in.');
      return;
    }
    if (remember) localStorage.setItem('orin-account', account);
    else localStorage.removeItem('orin-account');
    setLoggedIn(true);
  }
  if (loggedIn) return <Lobby account={account} onLogout={() => { setLoggedIn(false); setPassword(''); }} />;
  return <main className="app">
    <header className="topbar"><a className="logo" href="./">ORION STARS</a><div className="user-tools"><span className="balance">₹ <small>{loggedIn ? '0.00' : ''}</small></span><div>Welcome,ID: {loggedIn ? account : ''}<span className="chevron">⌄</span><small>Credit:{loggedIn ? '0.00' : 'NaN'}</small></div><button onClick={() => {setLoggedIn(false); setPassword('');}}> {loggedIn ? 'log out' : 'login out'}</button></div></header>
    <section className="lobby" aria-label="Game lobby">
      <div className="hero"><div className="palm palm-left">🌴</div><div className="palm palm-right">🌴</div><span className="money money-one">💵</span><span className="money money-two">💵</span><div className="hero-copy"><span>WELCOME TO THE ADVENTURE</span><h1>JUNGLE<br/><strong>RICHES</strong></h1><p>Discover a world of golden possibilities</p></div><div className="tiger">🐅</div></div>
      <div className="jackpots">{[['GRAND', '$1616.58'], ['MAJOR', '$582.36'], ['MINOR', '$108.65'], ['MINI', '$25.97']].map(([title, value]) => <div className="jackpot" key={title}><strong>{title}</strong><span>{value}</span></div>)}</div>
      <nav className="filters"><div>{['ALL', 'FAVORITE', 'FISH', 'SLOT'].map(name => <button key={name} className={tab === name ? 'active' : ''} onClick={() => setTab(name)}>{name}</button>)}</div><label className="search"><input aria-label="Find a game" placeholder="Find A Game" value={search} onChange={e => setSearch(e.target.value)}/><span>⌕</span></label></nav>
      <div className="games">{games.filter(([icon, name]) => name.toLowerCase().includes(search.toLowerCase()) && (tab !== 'FAVORITE' || favorites.includes(name)) && (tab !== 'FISH' || name === 'OCEAN MAGIC')).map(([icon, name], index) => <article className={'game game-' + index} key={name}><button className="favorite" aria-label={'Favorite ' + name} onClick={() => setFavorites(items => items.includes(name) ? items.filter(item => item !== name) : [...items, name])}>{favorites.includes(name) ? '★' : '☆'}</button><button className="game-play" onClick={() => setMessage(`${name} — game preview coming soon`)}><span>{icon}</span><h2>{name}</h2></button></article>)}</div>
      {message && <div className="toast" role="status">{message}<button onClick={() => setMessage('')} aria-label="Dismiss">×</button></div>}
    </section>
    {!loggedIn && <div className="overlay"><section className="login-dialog auth-dialog" style={{ width: dialogWidth, height: dialogHeight, zoom: dialogScale }} role="dialog" aria-modal="true" aria-labelledby="login-title">
      <svg className="frame" viewBox="0 0 1000 570" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="glow"><feGaussianBlur stdDeviation="2.4"/></filter><linearGradient id="edge"><stop stopColor="#00f5ff"/><stop offset=".5" stopColor="#007bff"/><stop offset="1" stopColor="#00f5ff"/></linearGradient></defs><path className="frame-glow" d="M60 58H27Q12 58 12 78L8 158 14 167V410L8 420 14 504Q14 525 30 525H112L146 557H350M650 557H844L878 525H970Q986 525 986 505L992 420 986 410V167L992 158 986 78Q986 58 971 58H940M70 58H205L225 36H290M710 36H775L795 58H930"/><path className="frame-line" d="M60 58H27Q12 58 12 78L8 158 14 167V410L8 420 14 504Q14 525 30 525H112L146 557H350M650 557H844L878 525H970Q986 525 986 505L992 420 986 410V167L992 158 986 78Q986 58 971 58H940M70 58H205L225 36H290M710 36H775L795 58H930"/><path className="inner-line" d="M35 80H965L972 155 965 165V414L972 425 964 503H35L28 425 35 414V165L28 155Z"/></svg>
      <div className="login-title" id="login-title">{registering ? 'REGISTER' : 'LOGIN'}</div><div className="arrows arrows-left">❯❯❯❯❯❯❯</div><div className="arrows arrows-right">❮❮❮❮❮❮❮</div>
      <div className="panel"><div className="stripe stripe-top"/>
        <form id="login-form" onSubmit={login}>
          <div className="form-row"><label htmlFor="account">{registering ? 'Account / Email' : 'Account'}</label><input id="account" autoComplete="username" placeholder={registering ? 'Account name or email' : 'Please Input Account'} value={account} onChange={e => setAccount(e.target.value)} pattern=".*\S.*" title="Enter an account name or email" required autoFocus/></div>
          <div className="form-row"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} placeholder={registering ? 'Create a password' : ''} value={password} onChange={e => setPassword(e.target.value)} minLength={registering ? 6 : undefined} required/></div>
          {registering ? <p className="auth-hint">Use an account name or email and a password with at least 6 characters. Frontend demo only.</p> : <label className="remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/><span>Remember me</span></label>}
          <div className="auth-switch"><button type="button" onClick={() => {setRegistering(!registering); setPassword(''); setRegistrationNotice('');}}>{registering ? 'Back to login' : 'Register'}</button></div>
          {registrationNotice && <p className="auth-notice" role="status">{registrationNotice}</p>}
        </form><div className="stripe stripe-bottom"/>
      </div>
      <div className="button-wrap"><button className="login-button" form="login-form" type="submit">{registering ? 'REGISTER' : 'LOGIN'}</button></div><div className="bottom-stripe left"/><div className="bottom-stripe right"/>
    </section></div>}
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
