
import { useState } from "react";

interface LoginProps {
  onLogin: () => void;
}

function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (username === "Admin" && password === "admin123") {
      onLogin();
    } else {
      setError("Väärä käyttäjätunnus tai salasana.");
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Vuorodemo</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Käyttäjätunnus</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              setError("");
            }}
            required
          />

          <label htmlFor="password">Salasana</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            required
          />

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary-button">
            Kirjaudu sisään
          </button>
        </form>

        <span className="demo-label">DEMO</span>
      </section>
    </main>
  );
}

export default Login;
