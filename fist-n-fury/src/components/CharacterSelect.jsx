import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CharacterSelect.css';
import { useGame } from '../pages/GameContext';

const API = 'http://localhost:5000';

const FIGHTERS = {
  baira: { name: 'Baira', image: '/BAIRA.png', },
  geo: { name: 'Geo', image: '/GEO.png',},
  theresa: { name: 'Theresa', image: '/THERESA.png', },
  theo: { name: 'Theo', image: '/THEO.png', },
};

const STAGES = [
  { id: 'school-hallway',image: '/school-hallway.png' },
  { id: 'computer-lab', image: '/computer-lab.webp' },
];

const ROUND_TIME = 60;

export default function CharacterSelection() {
  const navigate = useNavigate();
  const { setP1, setP2 } = useGame();

  const [selections, setSelections] = useState({ p1: null, p2: null });
  const [highlighted, setHighlighted] = useState({ p1: 'baira', p2: 'geo' });
  // 'p1' | 'p2' | null (null means both players have confirmed)
  const [activeSlot, setActiveSlot] = useState('p1');
  const [stageIndex, setStageIndex] = useState(0);

  const currentStage = STAGES[stageIndex];
  const isFightReady = Boolean(selections.p1 && selections.p2);

  const handlePreview = (fighterId) => {
    if (!activeSlot) return;
    setHighlighted((prev) => ({
      ...prev,
      [activeSlot]: fighterId,
    }));
  };

  const handleConfirm = (fighterId) => {
    if (!activeSlot) return;

    const confirmedSlot = activeSlot;
    const nextSelections = {
      ...selections,
      [confirmedSlot]: fighterId,
    };

    setHighlighted((prev) => ({
      ...prev,
      [confirmedSlot]: fighterId,
    }));
    setSelections(nextSelections);

    if (confirmedSlot === 'p1') {
      setActiveSlot(nextSelections.p2 === null ? 'p2' : null);
    } else {
      setActiveSlot(nextSelections.p1 === null ? 'p1' : null);
    }
  };

  const handleUnselect = (slot) => {
    setSelections((prev) => ({
      ...prev,
      [slot]: null,
    }));
    setActiveSlot(slot);
  };

  const handleChangeStage = (direction) => {
    setStageIndex((prev) => (prev + direction + STAGES.length) % STAGES.length);
  };

  const handleStartFight = async () => {
    if (!isFightReady) return;

    // shared context (e.g. "theo", "theresa")
    setP1(selections.p1);
    setP2(selections.p2);

    // save the picks to the database
    const players = JSON.parse(localStorage.getItem('players') || 'null');

    let setupId = null;
    try {
      const res = await fetch(`${API}/api/match-setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          player1_id: players.p1.id,
          player2_id: players.p2.id,
          player1_character: FIGHTERS[selections.p1].name,
          player2_character: FIGHTERS[selections.p2].name,
          stage: currentStage.id,
        }),
      });
      const data = await res.json();
      setupId = data.setup_id;
    } catch (err) {
      console.error('Could not save setup', err);
    }

    navigate('/fight', {
      state: {
        setupId,
        p1: { id: selections.p1, ...FIGHTERS[selections.p1] },
        p2: { id: selections.p2, ...FIGHTERS[selections.p2] },
        stage: currentStage,
        roundTime: ROUND_TIME,
      },
    });
  };

  const getStatusText = (slot) => {
    if (selections[slot]) return 'Confirmed';
    if (activeSlot === slot) return 'Your turn to choose';
    return slot === 'p2' ? 'Waiting for P1' : 'Waiting for P2';
  };

  const imageBackground = `url("${currentStage.image}") center / cover no-repeat`;
  const screenStyle = {
    '--stage-background': `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), ${imageBackground}`,
  };
  const stageCardStyle = {
    '--stage-preview': imageBackground,
  };

  const p1Fighter = FIGHTERS[highlighted.p1];
  const p2Fighter = FIGHTERS[highlighted.p2];

  return (
    <main className="game-screen" style={screenStyle}>
      <button
        className="select-back-btn"
        type="button"
        onClick={() => navigate('/')}
      >
        &lt; Back
      </button>

      {/* Player 1 Preview */}
      <section
        className="player-side player-side-left"
        id="p1-preview"
        aria-live="polite"
        style={{ '--fighter-color': p1Fighter.color }}
      >
        <h2 className="player-name" id="p1-name">
          {p1Fighter.name}
        </h2>
        <p className="selection-status" id="p1-status">
          {getStatusText('p1')}
        </p>
        <button
          className="unselect-button"
          id="p1-unselect"
          type="button"
          hidden={selections.p1 === null}
          onClick={() => handleUnselect('p1')}
        >
          Unselect
        </button>
        <div
          className="player-character is-image"
          id="p1-character"
          role="img"
          aria-label={p1Fighter.name}
          data-fighter={highlighted.p1}
        >
          <img className="player-portrait" src={p1Fighter.image} alt="" />
        </div>
      </section>

      {/* Center Stage & Fight Controls */}
      <section className="training-panel" aria-label="Training mode character select">
        <div className="map-selection">
          <div className="stage-picker" aria-label="Stage selection">
            <button
              className="arrow-button"
              id="previous-stage"
              type="button"
              aria-label="Previous stage"
              onClick={() => handleChangeStage(-1)}
            >
              &lt;
            </button>
            <div className="stage-card" style={stageCardStyle}>
              <span id="stage-name">{currentStage.name}</span>
            </div>
            <button
              className="arrow-button"
              id="next-stage"
              type="button"
              aria-label="Next stage"
              onClick={() => handleChangeStage(1)}
            >
              &gt;
            </button>
          </div>
          <p className="round-time">Round Time:{ROUND_TIME}</p>
        </div>

        <div className="player-tabs" aria-label="Player pick order" aria-live="polite">
          <span
            className="player-tab"
            data-slot="p1"
            aria-current={activeSlot === 'p1' ? 'step' : 'false'}
          >
            P1
          </span>
          <span
            className="player-tab"
            data-slot="p2"
            aria-current={activeSlot === 'p2' ? 'step' : 'false'}
          >
            P2
          </span>
        </div>

        <p
          className={`selection-hint ${isFightReady ? 'fight-ready' : ''}`}
          id="turn-message"
          role="status"
          aria-live="polite"
        >
          {activeSlot
            ? `${activeSlot.toUpperCase()}'s turn: click to preview, then double-click to confirm.`
            : 'Both players ready.'}
        </p>

        <button
          className="fight-button"
          type="button"
          disabled={!isFightReady}
          onClick={handleStartFight}
        >
          FIGHT!
        </button>
      </section>

      {/* Player 2 Preview */}
      <section
        className="player-side player-side-right"
        id="p2-preview"
        aria-live="polite"
        style={{ '--fighter-color': p2Fighter.color }}
      >
        <h2 className="player-name" id="p2-name">
          {p2Fighter.name}
        </h2>
        <p className="selection-status" id="p2-status">
          {getStatusText('p2')}
        </p>
        <button
          className="unselect-button"
          id="p2-unselect"
          type="button"
          hidden={selections.p2 === null}
          onClick={() => handleUnselect('p2')}
        >
          Unselect
        </button>
        <div
          className="player-character is-image"
          id="p2-character"
          role="img"
          aria-label={p2Fighter.name}
          data-fighter={highlighted.p2}
        >
          <img className="player-portrait" src={p2Fighter.image} alt="" />
        </div>
      </section>

      {/* Roster */}
      <section className="roster" aria-label="Character roster">
        {Object.entries(FIGHTERS).map(([fighterId, fighter]) => {
          const isPressed =
            activeSlot !== null && highlighted[activeSlot] === fighterId;

          return (
            <button
              key={fighterId}
              className="fighter"
              type="button"
              data-player={fighterId}
              aria-label={`Select ${fighter.name}`}
              aria-pressed={isPressed}
              onClick={() => handlePreview(fighterId)}
              onDoubleClick={() => handleConfirm(fighterId)}
            >
              <img className="fighter-portrait" src={fighter.image} alt="" />
              <span className="fighter-name">{fighter.name}</span>
              <span
                className="player-marker"
                data-slot="p1"
                hidden={selections.p1 !== fighterId}
              >
                P1
              </span>
              <span
                className="player-marker"
                data-slot="p2"
                hidden={selections.p2 !== fighterId}
              >
                P2
              </span>
            </button>
          );
        })}
      </section>
    </main>
  );
}