
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, User, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const result = register(formData);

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
          <h2>Be a part of something bigger.</h2>
          <p>
            Join a connected campus where students discover opportunities,
            collaborate and learn from each other.
          </p>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <Link to="/" className="brand auth-brand">
            <span className="brand-icon"><GraduationCap size={24} /></span>
            <span>Campus<span className="brand-highlight">Connect</span></span>
          </Link>

          <span className="section-eyebrow">GET STARTED</span>
          <h1>Create your account</h1>
          <p className="auth-subtitle">Join your campus community today.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="register-name">Full name</label>
            <div className="auth-input-wrap">
              <User size={18} />
              <input
                id="register-name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="register-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="register-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="register-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                id="register-password"
                name="password"
                type="password"
                placeholder="At least 6 characters"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>

            <label htmlFor="register-role">Register as</label>
            <select
              id="register-role"
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="student">Student</option>
              <option value="senior">Senior</option>
              <option value="alumni">Alumni</option>
              <option value="admin">Admin</option>
            </select>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary auth-submit">
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <p className="auth-demo-note">
            Demo frontend: registration is stored locally in this browser.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
