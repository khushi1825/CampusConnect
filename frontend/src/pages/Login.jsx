
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    const result = login(email, password, role);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-decoration">
        <div className="auth-decoration-content">
          <GraduationCap size={48} />
          <h2>Your campus. Your community. Your opportunities.</h2>
          <p>
            Sign in to connect with your campus community and make
            the most of every opportunity.
          </p>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <Link to="/" className="brand auth-brand">
            <span className="brand-icon"><GraduationCap size={24} /></span>
            <span>Campus<span className="brand-highlight">Connect</span></span>
          </Link>

          <span className="section-eyebrow">WELCOME BACK</span>
          <h1>Sign in to your account</h1>
          <p className="auth-subtitle">Enter your details to continue.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <label htmlFor="login-role">Login as</label>
            <select
              id="login-role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option value="student">Student</option>
              <option value="senior">Senior</option>
              <option value="alumni">Alumni</option>
              <option value="admin">Admin</option>
            </select>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary auth-submit">
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>

          <p className="auth-demo-note">
            Demo frontend: enter any valid email and password to continue.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
