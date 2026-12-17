import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import CharacterSelect from './components/CharacterSelect';
import './components/CharacterSelect.css';
import Profile from './components/Profile';
import Fightscene from './components/Fightscene';
import './components/Fightscene.css';
import { GameProvider } from "./pages/GameContext";


function Protected({ children }) {
  const players = JSON.parse(localStorage.getItem('players') || 'null');
  if (!players || !players.p1 || !players.p2) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
    console.log({ Home, Login, CharacterSelect, Profile, Fightscene, GameProvider });
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Protected><Home /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/character-select" element={<Protected><CharacterSelect /></Protected>} />
          <Route path="/fight" element={<Protected><Fightscene /></Protected>} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}