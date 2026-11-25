import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';


export default function Home() {
  const navigate = useNavigate();
  const [screen, setScreen] = useState('menu');
  const [dark, setDark] = useState(false);
  const [music, setMusic] = useState(50);

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  const back = (to) => <button className="btn" onClick={() => setScreen(to)}>Back</button>;

  return (
    <div className="stage">
      <div className="bg"></div>
      <main className="ui">

        {screen === 'menu' && (
          <section className="screen on">
            <h1>FIST N FURY</h1>
          <button className="btn" onClick={() => navigate('/character-select')}>Play</button>
          <button className="btn" onClick={() => setScreen('settings')}>Settings</button>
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
            <input type="range" min="0" max="100" value={music}
              onChange={(e) => setMusic(e.target.value)} />
            {back('settings')}
          </section>
        )}

        

      </main>
    </div>
  );
}