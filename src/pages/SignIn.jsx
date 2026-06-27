import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignIn() {
    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      alert("Welcome back! 🎉");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card premium-auth">
        <button
          className="back-circle"
          onClick={() => navigate("/")}
        >
          ←
        </button>

        <div className="auth-logo">✦</div>

        <p className="auth-kicker">Welcome back</p>

        <h2>Sign in to LifeFlow</h2>

        <p className="auth-subtitle">
          Continue building your day beautifully.
        </p>

        <div className="input-group">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="primary-btn auth-main-btn"
          onClick={handleSignIn}
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In ✦"}
        </button>

        <p className="auth-switch">
          New here?{" "}
          <button
            className="text-btn"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>
        </p>
      </div>
    </section>
  );
}

export default SignIn;