import React, { useEffect, useRef, useState } from 'react';
import './game-loading.css';

export default function GameLoading({ game, onReady, onBack }) {
  const readyCallback = useRef(onReady);
  readyCallback.current = onReady;
  const artwork = game.loadingImage || `/assets/games/${game.id}.png`;
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    let ready = false;
    let value = 0;
    let next;
    const images = [artwork, game.image, '/assets/games/box.png', '/assets/games/bar.png', '/assets/games/Exit.png'];
    const pending = images.map(src => new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = resolve; img.onerror = reject; img.src = src;
    }));
    Promise.all(pending).then(() => { ready = true; }).catch(() => { if (active) setFailed(true); });
    const timer = setInterval(() => {
      if (!active) return;
      value = Math.min(ready ? 100 : 90, value + 2.2);
      setProgress(value);
      if (value === 100) { clearInterval(timer); next = setTimeout(() => { if (active) readyCallback.current(); }, 250); }
    }, 65);
    return () => { active = false; clearInterval(timer); clearTimeout(next); };
  }, [game.id, game.image, artwork]);
  return <main className="original-game-loading">
    <div className="loading-scene">
      <img className="loading-scene-art" src={artwork} alt={`${game.name} loading screen`}/>
      <button className="loading-home" aria-label="Home - return to lobby" onClick={onBack}><img src="/assets/games/Exit.png" alt="HOME"/></button>
      <div className="loading-progress-area">
        <div className="loading-progress-track" role="progressbar" aria-label={`Loading ${game.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className="loading-progress-fill" style={{ width: `${progress}%` }}/></div>
        <div className="loading-percentage" role="status">{failed ? 'Unable to load artwork. Please return Home and try again.' : `${progress.toFixed(2)}%`}</div>
      </div>
    </div>
  </main>;
}
