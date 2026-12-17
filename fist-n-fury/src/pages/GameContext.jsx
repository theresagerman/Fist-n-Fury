import { createContext, useContext, useEffect, useState } from "react";

const GameContext = createContext();

export const bgm = (window.__bgm ??= new Audio("/start-up menu.mp3"));
bgm.loop = true;

export function GameProvider({ children }) {
  const [p1, setP1] = useState(null);
  const [p2, setP2] = useState(null);
  const [music, setMusic] = useState(50);
  const [inFight, setInFight] = useState(false); 

  const resetGame = () => {
    setP1(null);
    setP2(null);
    setInFight(false);
  };

  useEffect(() => {
    bgm.volume = music / 50;

    if (inFight || music === 0) {
      bgm.pause();
      return;
    }

    const play = () => bgm.play().catch(() => {});

    play();
    window.addEventListener("pointerdown", play, { once: true });
    window.addEventListener("keydown", play, { once: true });

    return () => {
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("keydown", play);
    };
  }, [music, inFight]);

  return (
    <GameContext.Provider
      value={{ p1, setP1, p2, setP2, resetGame, music, setMusic, inFight, setInFight }}
    >
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);