import { useState } from "react";
import "./App.css";

function App() {
  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();

    // Enkel koll så att fälten inte är tomma
    if (!email.trim() || !password.trim()) {
      return;
    }

    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    setRememberMe(false);
  };

  // Visningsnamn efter inloggning (allt före @ i e-post)
  const displayName = email ? email.split("@")[0] : "vän";

  return (
    <div className="app">
      {/* LOGIN-SIDA */}
      {!isLoggedIn && (
        <main className="login-page">
          <h1 className="app-title">Mindly</h1>
          <p className="login-text">
            Logga in för att följa ditt mående och dina övningar.
          </p>

          <form className="login-form" onSubmit={handleLogin}>
            <label htmlFor="email" className="login-label">
              E-post
            </label>
            <input
              id="email"
              type="email"
              placeholder="namn@example.com"
              className="login-input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <label htmlFor="password" className="login-label">
              Lösenord
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="login-input"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            {/* Spara uppgifter + glömt lösenord */}
            <div className="form-row">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Spara uppgifter</span>
              </label>

              <button
                type="button"
                className="link-button"
                onClick={() =>
                  alert("Här skulle glömt lösenord-flödet vara 🙂")
                }
              >
                Glömt lösenord?
              </button>
            </div>

            <button type="submit" className="login-button">
              Logga in
            </button>

            {/* Skapa konto */}
            <button
              type="button"
              className="secondary-button"
              onClick={() =>
                alert("Här skulle skapa konto-flödet vara 🙂")
              }
            >
              Skapa konto
            </button>

            {/* Divider */}
            <div className="divider">
              <span>eller logga in med</span>
            </div>

            {/* Social login-knappar (bara UI) */}
            <div className="social-buttons">
              <button
                type="button"
                className="social-button social-google"
                onClick={() => alert("Google-login är bara UI här ✨")}
              >
                Logga in med Google
              </button>
              <button
                type="button"
                className="social-button social-facebook"
                onClick={() => alert("Facebook-login är bara UI här ✨")}
              >
                Logga in med Facebook
              </button>
              <button
                type="button"
                className="social-button social-apple"
                onClick={() => alert("Apple-login är bara UI här ✨")}
              >
                Logga in med Apple
              </button>
            </div>
          </form>
        </main>
      )}

      {/* HEMVY EFTER LOGIN (placeholder så länge) */}
      {isLoggedIn && (
        <main className="home-page">
          <h1 className="home-title">Hej {displayName}!</h1>
          <p className="home-text">
            Här kommer din riktiga Mindly-startsida sen 💚
          </p>

          <button onClick={handleLogout} className="logout-button">
            Logga ut
          </button>
        </main>
      )}
    </div>
  );
}

export default App;
