import { useState } from 'react';
import "./Profile.css";

const ALL_FIGHTERS = [
  { name: "Theresa", bgClass: "bg-theresa" },
  { name: "Theo",    bgClass: "bg-theo" },
  { name: "Baira",    bgClass: "bg-baira" },
  { name: "Geo",     bgClass: "bg-geo" },
];

export default function Profile() {
  const [index, setIndex] = useState(0);
  const { bgClass } = ALL_FIGHTERS[index];

  const goPrev = () => setIndex((i) => (i === 0 ? ALL_FIGHTERS.length - 1 : i - 1));
  const goNext = () => setIndex((i) => (i === ALL_FIGHTERS.length - 1 ? 0 : i + 1));

  return (
    <main className={`profile-screen ${bgClass}`}>
      <button className="profile-nav-btn nav-left" onClick={goPrev}>
        &lt; Prev
      </button>
      <button className="profile-nav-btn nav-right" onClick={goNext}>
        Next &gt;
      </button>
    </main>
  );
}