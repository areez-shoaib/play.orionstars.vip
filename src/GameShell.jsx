import React, { useRef, useState } from 'react';
import CreditModal from './CreditModal';
import './game-shell.css';

function MenuIcon({ name }) {
  const paths = {
    home: <path d="M3 14 16 3l13 11h-4v15h-7v-9h-5v9H7V14Z" fill="currentColor" stroke="none"/>,
    game: <><path d="M9 9h14c4 0 8 14 6 17-2 3-7-4-9-4h-8c-2 0-7 7-9 4C1 23 5 9 9 9Z" fill="currentColor" stroke="none"/><path d="M10 13v8m-4-4h8m9-3v1m3 4v1" stroke="#8b370a" strokeWidth="3"/></>,
    sound: <><path d="M3 12h6l8-7v22l-8-7H3Z" fill="currentColor" stroke="none"/><path d="M22 10q7 6 0 12m4-17q11 11 0 22"/></>,
    muted: <><path d="M3 12h6l8-7v22l-8-7H3Z" fill="currentColor" stroke="none"/><path d="m22 11 8 10m0-10-8 10"/></>,
    bulb: <><path d="M11 24v-3C0 12 9 3 16 3s16 9 5 18v3Zm1 4h8m-7 3h6M10 11q1-4 5-4"/></>,
    info: <><circle cx="18" cy="6" r="3" fill="currentColor" stroke="none"/><path d="m16 13-4 14q-1 5 7 0m-7-13 6-2" strokeWidth="5"/></>,
    down: <path d="m6 8 10 10L26 8M6 18l10 10 10-10"/>,
    menu: <path d="M5 8h22M5 16h22M5 24h22"/>,
  };
  return <svg viewBox="0 0 32 34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function GameShell({ children, game, onBack, balance = 0, bet = 0.2, onBetChange, onSpin, spinning = false, status = 'GOOD LUCK!', lines = 20, onDemoRefill }) {
  const root = useRef(null);
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(true);
  const [creditModal, setCreditModal] = useState(false);
  const [message, setMessage] = useState('');
  async function fullscreen() {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await root.current.requestFullscreen(); }
    catch { setMessage('Fullscreen is unavailable in this browser.'); }
  }
  function spin() {
    if (balance < bet) { setCreditModal(true); return; }
    onSpin?.();
  }
  return <main className="shared-game-shell" ref={root} aria-label={game.name}>
    <header className="shared-jackpot-bar"><div className="shared-jackpot-group"><div className="shared-grand"><img src="/assets/orion/grand-label.png" alt="GRAND"/><span>$1,500.00</span></div><div className="shared-major"><img src="/assets/orion/major-label.png" alt="MAJOR"/><span>$500.00</span></div></div><div className="shared-jackpot-group"><div className="shared-minor"><img src="/assets/orion/minor-label.png" alt="MINOR"/><span>$100.00</span></div><div className="shared-mini"><img src="/assets/orion/mini-label.png" alt="MINI"/><span>$20.00</span></div></div></header>
    <section className="shared-game-body">{children}</section>
    <footer className="shared-game-controls">
      <button className="shell-menu" aria-label={menu ? 'Close game menu' : 'Open game menu'} aria-expanded={menu} aria-controls="game-icon-menu" onClick={() => setMenu(value => !value)}><MenuIcon name={menu ? 'down' : 'menu'}/></button>
      <button className="shell-square shell-fullscreen" aria-label="Fullscreen" onClick={fullscreen}>⛶</button>
      <div className="shell-balance">BALANCE: <strong>{balance.toFixed(2)}</strong></div>
      <div className="shell-status" role="status">{spinning ? 'SPINNING…' : status}</div>
      <button className="shell-square shell-bet-minus" aria-label="Decrease total pay" disabled={spinning || bet <= 0.2} onClick={() => onBetChange?.(Math.max(0.2,Math.round((bet-0.2)*100)/100))}>−</button>
      <div className="shell-total"><span>TOTAL PAY</span><strong>{bet.toFixed(2)}</strong><small>{lines} LINES</small></div>
      <button className="shell-square shell-bet-plus" aria-label="Increase total pay" disabled={spinning || bet >= 100} onClick={() => onBetChange?.(Math.min(100,Math.round((bet+0.2)*100)/100))}>+</button>
      <button className="shell-square shell-turbo" aria-label="Game information" onClick={() => setMessage('Frontend demo. Credits are virtual. Only Dark Castle and Bingo Night currently have playable demo rules.')}>ϟ</button>
      <button className="shell-spin" disabled={spinning} onClick={spin}><strong>SPIN</strong><span>HOLD FOR AUTO</span></button>
    </footer>
    {menu && <nav id="game-icon-menu" className="shell-icon-menu" aria-label="Game menu" onKeyDown={event => { if (event.key === 'Escape') { setMenu(false); root.current.querySelector('.shell-menu')?.focus(); } }}>
      <button className="icon-menu-home" aria-label="Home - return to lobby" title="Home" onClick={onBack}><MenuIcon name="home"/></button>
      <button className="icon-menu-game" aria-label="Demo game controls" title="Game controls" onClick={() => {setMenu(false);setMessage(onDemoRefill ? 'Demo controls: adjust TOTAL PAY with + and −, then press SPIN. You can add virtual credits below.' : 'This game is a frontend preview. Use Home to select a different game.');}}><MenuIcon name="game"/></button>
      <button className="icon-menu-sound" aria-label={sound ? 'Mute sound' : 'Enable sound'} aria-pressed={!sound} title={sound ? 'Mute sound' : 'Enable sound'} onClick={() => setSound(value => !value)}><MenuIcon name={sound ? 'sound' : 'muted'}/></button>
      <button className="icon-menu-tips" aria-label="How to play" title="How to play" onClick={() => {setMenu(false);setMessage('Choose your total pay with + or −. Press SPIN to play. Matching symbols from the left award demo credits in playable demos. Insufficient balance shows a credit message.');}}><MenuIcon name="bulb"/></button>
      <button className="icon-menu-info" aria-label="Game information" title="Information" onClick={() => {setMenu(false);setMessage(`${game.name} — frontend demo. Credits are virtual; there are no real-money transactions. Sound controls are ready for future game audio.`);}}><MenuIcon name="info"/></button>
    </nav>}
    {message && <div className="shell-message" role="status">{message}{onDemoRefill && message.startsWith('Demo controls:') && <button onClick={() => {onDemoRefill();setMessage('');}}>Add 1,000 demo credits</button>}<button onClick={() => setMessage('')}>OK</button></div>}
    {creditModal && <CreditModal onClose={() => setCreditModal(false)}/>}
  </main>;
}

export function GamePreview({ game, onBack }) {
  const [bet, setBet] = useState(0.2);
  const [warning, setWarning] = useState(true);
  return <GameShell game={game} onBack={onBack} bet={bet} onBetChange={setBet}>
    <div className="shell-preview-art" style={{ backgroundImage: `url(/assets/games/${game.id}.png)` }}><span>{game.name} · Frontend preview</span></div>
    {warning && <CreditModal onClose={() => setWarning(false)}/>}
  </GameShell>;
}
