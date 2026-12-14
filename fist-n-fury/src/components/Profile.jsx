import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react'; 
import "./Profile.css";

function Typewriter({ text, speed = 120 }) {
  const [shown, setShown] = useState(""); 

  useEffect(() => {
    setShown(""); 
    let i = 0;

    const timer = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(timer); 
    }, speed);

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
  },
  {
    name: "Theo",
    role: "TECHNICAL",
    roleClass: "technical",
    bgClass: "bg-theo",
    stats: { speed: 35, attack: 30, heavyAttack: 30, health: 30, energy: 75 },
  },
  {
    name: "Baira",
    role: "BALANCED",
    roleClass: "balanced",
    bgClass: "bg-baira",
    stats: { speed: 40, attack: 40, heavyAttack: 40, health: 40, energy: 40 },
  },
  {
    name: "Geo",
    role: "TANK",
    roleClass: "tank",
    bgClass: "bg-geo",
    stats: { speed: 15, attack: 35, heavyAttack: 60, health: 70, energy: 20 },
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

const TYPE_SPEED = 120;

export default function Profile() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);

  const fighter = ALL_FIGHTERS[index];
  const { name, role, roleClass = "", bgClass, stats, tip } = fighter;

  const goPrev = () => setIndex((i) => (i === 0 ? ALL_FIGHTERS.length - 1 : i - 1));

  const goNext = () => setIndex((i) => (i === ALL_FIGHTERS.length - 1 ? 0 : i + 1));

  const goBack = () => navigate('/home');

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