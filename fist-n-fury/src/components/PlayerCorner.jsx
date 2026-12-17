import { useNavigate } from 'react-router-dom';
import './PlayerCorner.css';

export default function PlayerCorner({ slot }) {
  const navigate = useNavigate();
  const players = JSON.parse(localStorage.getItem('players') || 'null') || {};
  const player = players[slot];
  const name = (player?.email || player?.username || '').split('@')[0];

  const handleLogout = () => {
    localStorage.setItem('players', JSON.stringify({ ...players, [slot]: null }));
    navigate('/');
  };

  return (
    <div className={`player-corner player-corner-${slot === 'p1' ? 'left' : 'right'}`}>
      <span className="player-corner-label">{slot.toUpperCase()}</span>
      <span className="player-corner-name">{name}</span>
      <button
        type="button"
        className="player-corner-logout"
        aria-label={`Log out Player ${slot === 'p1' ? 1 : 2}`}
        title="Log out"
        onClick={handleLogout}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      </button>
    </div>
  );
}