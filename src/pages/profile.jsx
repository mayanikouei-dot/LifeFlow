import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Profile() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  async function handleSignOut() {
    await signOut(auth);
    navigate("/");
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-shell">
        <button className="back-circle" onClick={() => navigate("/dashboard")}>
          ←
        </button>

        <div className="dashboard-hero">
          <div>
            <p className="auth-kicker">Profile</p>
            <h2>Your LifeFlow account 👤</h2>
            <p className="auth-subtitle">
              Manage your account, preferences, and settings.
            </p>
          </div>
        </div>

        <div className="dashboard-card wide-card">
          <p>Email</p>
          <h3>{user?.email || "No user signed in"}</h3>

          <button className="primary-btn" onClick={handleSignOut}>
            Sign Out
          </button>
        </div>
      </div>
    </section>
  );
}

export default Profile;