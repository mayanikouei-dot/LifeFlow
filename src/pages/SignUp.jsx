import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(auth, email.trim(), password);

      alert("🎉 Account created successfully!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card premium-auth">
        <button className="back-circle" onClick={() => navigate("/")}>
          ←
        </button>

        <div className="auth-logo">✦</div>

        <p className="auth-kicker">Create your LifeFlow</p>

        <h2>Create your account</h2>

        <p className="auth-subtitle">
          Start with a beautiful system for your days, goals, habits, and future.
        </p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
          onClick={handleSignUp}
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account ✦"}
        </button>

        <div className="divider">
          <span></span>
          <p>OR CONTINUE WITH</p>
          <span></span>
        </div>

        <button type="button" className="social-btn">
          Continue with Google
        </button>

        <button type="button" className="social-btn">
          Continue with Apple
        </button>

        <p className="auth-switch">
          Already have an account?{" "}
          <button className="text-btn" onClick={() => navigate("/signin")}>
            Sign In
          </button>
        </p>
      </div>
    </section>
  );
}

export default SignUp;