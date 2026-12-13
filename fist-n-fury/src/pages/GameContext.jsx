import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [p1, setP1] = useState(null);
  const [p2, setP2] = useState(null);

  const resetGame = () => {
    setP1(null);
    setP2(null);
  };

  return (
    <GameContext.Provider value={{ p1, setP1, p2, setP2, resetGame }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);