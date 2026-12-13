import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const API = "http://localhost:5000";

function PlayerCard({ label, user, onSuccess, onLogout }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already logged in: show who it is instead of the form
  if (user) {
    return (
      <div className="login-card">
        <h2>{label}</h2>
        <p className="login-ok">{user.email}</p>
        <button type="button" onClick={onLogout}>Log Out</button>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const route = mode === "login" ? "/api/login" : "/api/register";
      // email is sent as the username (users table: id, username, password_hash)
      const res = await fetch(API + route, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || "Something went wrong");
      if (mode === "register") {
        setMode("login");
        setPassword("");
        setError("Account created. Now log in.");
      } else {
        const msg = onSuccess({ ...data, email });
        if (msg) setError(msg);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="login-card" onSubmit={handleSubmit}>
      <h2>{label}</h2>
      <p className="login-sub">{mode === "login" ? "Log in" : "Create account"}</p>

      <label>Email</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

      <label>Password</label>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

      {error && <p className="login-error">{error}</p>}

      <button type="submit" disabled={loading}>
        {mode === "login" ? "Log In" : "Create Account"}
      </button>

      <button
        type="button"
        className="login-link"
        onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
      >
        {mode === "login" ? "Create Account" : "Back to Log In"}
      </button>
    </form>
  );
}

const EMPTY = { p1: null, p2: null };
const readPlayers = () => JSON.parse(localStorage.getItem("players") || "null") || EMPTY;

export default function Login() {
  const navigate = useNavigate();
  const [players, setPlayers] = useState(readPlayers);

  function save(next) {
    localStorage.setItem("players", JSON.stringify(next));
    setPlayers(next);
  }

  function handleSuccess(slot, data) {
    const current = readPlayers(); // always the latest saved players
    const other = slot === "p1" ? current.p2 : current.p1;
    if (other && other.email === data.email) {
      return "Use a different account from the other player.";
    }
    const next = { ...current, [slot]: data };
    save(next);
    if (next.p1 && next.p2) navigate("/home");
  }

  function handleLogout(slot) {
    save({ ...readPlayers(), [slot]: null });
  }

  return (
    <div className="login-page">
      <h1>FIST N FURY</h1>
      <div className="login-row">
        <PlayerCard label="Player 1" user={players.p1}
          onSuccess={(d) => handleSuccess("p1", d)} onLogout={() => handleLogout("p1")} />
        <PlayerCard label="Player 2" user={players.p2}
          onSuccess={(d) => handleSuccess("p2", d)} onLogout={() => handleLogout("p2")} />
      </div>
      {players.p1 && players.p2 && (
        <button className="login-continue" onClick={() => navigate("/home")}>Continue</button>
      )}
    </div>
  );
}
