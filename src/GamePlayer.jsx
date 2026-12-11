import React, { useEffect, useRef, useState } from 'react';
import './game-player.css';
import CreditModal from './CreditModal';
import GameShell from './GameShell';

const symbols = ['♜', '♛', '💎', '🔮', '🦇', 'A', 'K', 'Q'];
const makeBoard = () => Array.from({ length: 15 }, () => Math.floor(Math.random() * symbols.length));
export function scoreBoard(board, bet) {
  const lines = [[0,1,2,3,4], [5,6,7,8,9], [10,11,12,13,14], [0,6,12,8,4], [10,6,2,8,14]];
  let win = 0;
  const cells = new Set();
  for (const line of lines) {
    let count = 1;
    while (count < 5 && board[line[count]] === board[line[0]]) count++;
    if (count >= 3) { win += bet * ({3:2,4:5,5:15}[count]); line.slice(0,count).forEach(i => cells.add(i)); }
  }
  return { win, cells: [...cells] };
}

export default function GamePlayer({ game, onBack }) {
  const [board, setBoard] = useState(makeBoard);
  const [credits, setCredits] = useState(0);
  const [creditModal, setCreditModal] = useState(true);
  const [bet, setBet] = useState(0.2);
  const [win, setWin] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winningCells, setWinningCells] = useState([]);
  const [help, setHelp] = useState(false);
  const [status, setStatus] = useState('Choose your bet, then press SPIN');
  const interval = useRef(null);
  const finish = useRef(null);
  const locked = useRef(false);
  const stage = useRef(null);
  const bingo = game.id === 2265;
  useEffect(() => () => { clearInterval(interval.current); clearTimeout(finish.current); }, []);
  function spin() {
    if (locked.current) return;
    if (credits < bet) { setCreditModal(true); return; }
    locked.current = true;
    setSpinning(true); setWinningCells([]); setWin(0);
    setCredits(value => value - bet); setStatus('Good luck!');
    interval.current = setInterval(() => setBoard(makeBoard()), 85);
    finish.current = setTimeout(() => {
      clearInterval(interval.current);
      const result = makeBoard();
      const scored = scoreBoard(result, bet);
      setBoard(result); setWin(scored.win); setWinningCells(scored.cells);
      setCredits(value => value + scored.win);
      setStatus(scored.win ? `You won ${scored.win} demo credits!` : 'No matching line. Try another spin!');
      setSpinning(false); locked.current = false;
    }, 1400);
  }
  async function fullscreen() {
    try { if (!document.fullscreenElement) await stage.current.requestFullscreen(); else await document.exitFullscreen(); }
    catch { setStatus('Fullscreen is unavailable in this browser.'); }
  }
  return <GameShell game={game} onBack={onBack} balance={credits} bet={bet} onBetChange={setBet} onSpin={spin} spinning={spinning} status={win ? 'WIN ' + win.toFixed(2) : 'GOOD LUCK!'} lines={5} onDemoRefill={() => {setCredits(1000);setWin(0);setStatus('Demo credits refilled.');}}>
    <div className={'demo-game ' + (bingo ? 'bingo-game' : 'castle-game')}>
    <section className="game-cabinet" aria-label={game.name}>
      <div className="game-art" style={{ backgroundImage: `url(${game.image})` }}/>
      <div className="game-title"><span>{bingo ? '♠  ♥  ♣  ♦' : '✦  THE GATES ARE OPEN  ✦'}</span><h1>{game.name}</h1><p>{bingo ? 'A night of lucky possibilities' : 'Discover the treasures of the castle'}</p></div>
      <div className={'reels-window' + (spinning ? ' is-spinning' : '')} aria-label="Five reels, three rows" aria-busy={spinning}>
        {board.map((symbol, index) => <div key={index} className={'reel-cell symbol-' + symbol + (winningCells.includes(index) ? ' winning-cell' : '')}>{bingo ? ['♠','♥','💎','★','♣','A','K','Q'][symbol] : symbols[symbol]}</div>)}
      </div>
      <p className="spin-status" role="status">{status}</p>
      <p className="game-footnote">5 paylines · Match 3 or more from the left · Demo rules and visuals differ from the original game.</p>
    </section>
    </div>
    {creditModal && <CreditModal onClose={() => setCreditModal(false)}/>}
    {help && <div className="game-help-overlay"><section role="dialog" aria-modal="true" aria-labelledby="rules-title"><h2 id="rules-title">How to play</h2><p>Set a bet between 5 and 100 demo credits. Each spin deducts your bet. Match the same symbol from the left on any of 3 horizontal or 2 diagonal lines.</p><p>3 matching symbols: 2× bet<br/>4 matching symbols: 5× bet<br/>5 matching symbols: 15× bet</p><p>Wins across lines add together. Credits are virtual and reset when you leave. This is a standalone demo, with its own rules.</p><button autoFocus onClick={() => setHelp(false)}>Got it</button></section></div>}
  </GameShell>;
}
