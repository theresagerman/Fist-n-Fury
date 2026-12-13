import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

export default function Home() {
  const navigate = useNavigate();
  const [screen, setScreen] = useState('menu');
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === 'true');
  const [music, setMusic] = useState(50); 

  const bgm = useRef(null);

  useEffect(() => {
    bgm.current = new Audio('/start-up menu.mp3');
    bgm.current.loop = true;
    return () => bgm.current.pause();
  }, []);

  useEffect(() => {
    if (bgm.current) bgm.current.volume = music / 100;
  }, [music]);

  const startMusic = () => bgm.current.play().catch(() => {});

const [players, setPlayers] = useState([]);

useEffect(() => {
  if (screen === 'leaderboard') {
    fetch('http://localhost:5000/api/leaderboard')
      .then((res) => res.json())
      .then((data) => setPlayers(data))
      .catch(() => setPlayers([]));
  }
}, [screen]);

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('dark', dark);
  }, [dark]);

  const back = (to) => (
    <button className="btn" onClick={() => setScreen(to)}>Back</button>
  );

  return (
    <div className="stage" onClick={startMusic}>
      <div className="bg"></div>
      <main className="ui">

        {screen === 'menu' && (
          <section className="screen on">
            <h1>FIST N FURY</h1>
            <button className="btn" onClick={() => navigate('/character-select')}>Play</button>
            <button className="btn" onClick={() => setScreen('leaderboard')}>Leaderboard</button>
            <button className="btn" onClick={() => navigate('/profile')}>Characters</button>
            <button className="btn" onClick={() => setScreen('settings')}>Settings</button>
          </section>
        )}



        {screen === 'leaderboard' && (
          <section className="screen panel on">
            <h2>Leaderboard</h2>
            {players.length === 0 && <p>No matches played yet.</p>}
            {[...players]
            .sort((a, b) => b.wins - a.wins || a.losses - b.losses)
            .map((p, i) => {
            const total = p.wins + p.losses;
            const rate = total === 0 ? 0 : Math.round((p.wins / total) * 100);
            return (
            <div className={`row rank rank-${i + 1}`} key={p.username + p.character}>
            <label>
              {['🥇', '🥈', '🥉'][i] || ''} {i + 1}. {p.username} ({p.character})
            </label>
            <span>{p.wins}W / {p.losses}L ({rate}%)</span>
            </div>
            );
            })}
            {back('menu')}
          </section>
      )}

        {screen === 'settings' && (
          <section className="screen panel on">
            <h2>Settings</h2>
            <button className="btn" onClick={() => setScreen('sound')}>Sound</button>
            <button className="btn sw" onClick={() => setDark(!dark)}>
              Dark Mode <b>{dark ? 'ON' : 'OFF'}</b>
            </button>
            {back('menu')}
          </section>
        )}

        {screen === 'sound' && (
          <section className="screen panel on">
            <h2>Sound</h2>
            <div className="row"><label>Music</label><span>{music}%</span></div>
            <input
              type="range"
              min="0"
              max="100"
              value={music}
              onChange={(e) => setMusic(Number(e.target.value))}
            />
            {back('settings')}
          </section>
        )}

      </main>
    </div>
  );
}