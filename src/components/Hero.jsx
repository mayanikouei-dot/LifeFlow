import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-left">
        <div className="badge">✨ Your life, elevated.</div>

        <h1>
          Your AI life,
          <span> beautifully organized.</span>
        </h1>

        <p className="description">
          LifeFlow brings planning, habits, school, wellness, money, and goals
          into one intelligent system built around your real life.
        </p>

        <div className="actions">
          <button className="primary-btn" onClick={() => navigate("/signup")}>
            Create Account ✦
          </button>

          <button className="secondary-btn" onClick={() => navigate("/signin")}>
            Sign In
          </button>
        </div>

        <div className="trust-row">
          <span>Private by design</span>
          <span>AI-powered</span>
          <span>Built for iPhone</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;