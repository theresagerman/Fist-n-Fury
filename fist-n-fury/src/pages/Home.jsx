import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from './GameContext';
import PlayerCorner from '../components/PlayerCorner';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { music, setMusic } = useGame();
  const [screen, setScreen] = useState('menu');
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === 'true');
  const [players, setPlayers] = useState([]);
  const [showAll, setShowAll] = useState(false);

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
    <div className="stage">
      <div className="bg"></div>

      <PlayerCorner slot="p1" />
      <PlayerCorner slot="p2" />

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
          <>
            <div className="lb-back-wrap">
              {back('menu')}
            </div>

            <section className="screen panel on lb-panel">
              <h2 className="lb-title">🏆 LEADERBOARD</h2>

              {players.length === 0 && <p className="lb-empty">No matches played yet.</p>}

              <div className="lb-list">
                {[...players]
                  .sort((a, b) => b.wins - a.wins || a.losses - b.losses)
                  .slice(0, showAll ? players.length : 5)
                  .map((p, i) => {
                    const total = p.wins + p.losses;
                    const rate = total === 0 ? 0 : Math.round((p.wins / total) * 100);
                    const name = p.username.split('@')[0];

                    return (
                      <div className={`lb-card lb-rank-${i + 1}`} key={p.username}>
                        <div className="lb-badge">
                          {['🥇', '🥈', '🥉'][i] || i + 1}
                        </div>

                        <div className="lb-info">
                          <div className="lb-name">{name}</div>
                          {p.character && <div className="lb-char">{p.character}</div>}
                          <div className="lb-bar">
                            <div className="lb-bar-fill" style={{ width: `${rate}%` }} />
                          </div>
                        </div>

                        <div className="lb-stats">
                          <div className="lb-record">
                            <span className="lb-w">{p.wins}W</span>
                            <span className="lb-sep"> / </span>
                            <span className="lb-l">{p.losses}L</span>
                          </div>
                          <div className="lb-rate">{rate}%</div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {players.length > 5 && (
                <button
                  type="button"
                  className="lb-more-btn"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  {showAll ? 'SHOW LESS ▲' : `SEE MORE (${players.length - 5}) ▼`}
                </button>
              )}
            </section>
          </>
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
              max="50"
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