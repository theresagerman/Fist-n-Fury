import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react'; // useEffect is needed by Typewriter
import "./Profile.css";

// NEW: types `text` one letter at a time, followed by a blinking cursor.
// Props: text = the string to type, speed = milliseconds per letter.
function Typewriter({ text, speed = 120 }) {
  const [shown, setShown] = useState(""); // the part of the text typed so far

  useEffect(() => {
    setShown(""); // start empty every time `text` changes (new fighter)
    let i = 0;

    // every `speed` ms, reveal one more letter
    const timer = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(timer); // stop when the name is complete
    }, speed);

    // cleanup: cancel the timer if the fighter changes mid-typing,
    // so two names never type at the same time
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <>
      {shown}
      <span className="cursor">_</span>
    </>
  );
}

export const ALL_FIGHTERS = [
  {
    name: "Theresa",
    role: "SPEED",
    roleClass: "speed",
    bgClass: "bg-theresa",
    stats: { speed: 60, attack: 40, heavyAttack: 25, health: 35, energy: 40 },
    ability: { name: "Dash Dodge", description: "20% chance to dodge an incoming attack" },
    tip: "Fast and agile, hits quickly and can dodge hits",
  },
  {
    name: "Theo",
    role: "TECHNICAL",
    roleClass: "technical",
    bgClass: "bg-theo",
    stats: { speed: 35, attack: 30, heavyAttack: 30, health: 30, energy: 75 },
    ability: { name: "Overcharge", description: "Special moves cost less energy" },
    tip: "Energy fighter: recovers energy faster, so he can use more special moves",
  },
  {
    name: "Baira",
    role: "BALANCED",
    roleClass: "balanced",
    bgClass: "bg-baira",
    stats: { speed: 40, attack: 40, heavyAttack: 40, health: 40, energy: 40 },
    ability: { name: "Clutch", description: "Deals 25% more damage when health is below 30%" },
    tip: "All-rounder: no weakness, and hits harder when it counts",
  },
  {
    name: "Geo",
    role: "TANK",
    roleClass: "tank",
    bgClass: "bg-geo",
    stats: { speed: 15, attack: 35, heavyAttack: 60, health: 70, energy: 20 },
    ability: { name: "Iron Skin", description: "Takes 15% less damage while blocking" },
    tip: "Heavy hitter with big health, but slow",
  },
];

const STAT_LABELS = [
  ["speed", "Speed"],
  ["attack", "Attack"],
  ["heavyAttack", "Heavy Attack"],
  ["health", "Health"],
  ["energy", "Energy"],
];

const fmt = (v) => `${v > 0 ? "+" : ""}${v}%`;
const toWidth = (v) => `${Math.min(100, v)}%`;

// NEW: typing speed in milliseconds per letter (lower = faster)
const TYPE_SPEED = 120;

export default function Profile() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);

  const fighter = ALL_FIGHTERS[index];
  const { name, role, roleClass = "", bgClass, stats, tip } = fighter;

  // first fighter (0): go back to the last one
  const goPrev = () => setIndex((i) => (i === 0 ? ALL_FIGHTERS.length - 1 : i - 1));

  // last fighter: wrap around to the first one (0)
  const goNext = () => setIndex((i) => (i === ALL_FIGHTERS.length - 1 ? 0 : i + 1));

  const goBack = () => navigate('/');

  return (
    <main className={`profile-screen ${bgClass}`}>

      <button className="profile-back" onClick={goBack}>
        &lt; Back
      </button>

      <button
        className="profile-nav-btn nav-left"
        onClick={goPrev}
        aria-label="Previous fighter"
      >
        &lt;
      </button>

      <section className="profile-card">
        <header className="profile-header">
          <h1 className="profile-title">Profile</h1>
        </header>

        <div className="profile-id">
          <div>
            <p className="profile-label">Fighter</p>

            {/* NEW: the name is typed out letter by letter.
                When `name` changes (next/prev fighter), it types again from scratch. */}
            <h2 className="profile-name">
              <Typewriter text={name} speed={TYPE_SPEED} />
            </h2>
          </div>
          <div className="profile-role">
            <p className="profile-label">Role</p>
            <span className={`profile-role-badge ${roleClass}`}>{role}</span>
          </div>
        </div>

        <div className="profile-stats">
          <ul className="profile-bars">
            {STAT_LABELS.map(([key, label]) => (
              <li className="bar-row" key={key}>
                <span className="bar-label">{label}</span>
                <span className="bar-value">{fmt(stats[key])}</span>
                <span className="bar-track">
                  <span
                    className="bar-fill"
                    style={{ width: toWidth(Math.abs(stats[key]) * 5) }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="profile-tip">{tip}</p>
      </section>

      <button
        className="profile-nav-btn nav-right"
        onClick={goNext}
        aria-label="Next fighter"
      >
        &gt;
      </button>
    </main>
  );
}