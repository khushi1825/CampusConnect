
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, GraduationCap, LogOut, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          {user && (
            <button className="icon-button mobile-menu" onClick={onMenuClick}>
              <Menu size={21} />
            </button>
          )}

          <Link to="/" className="brand">
            <span className="brand-icon">
              <GraduationCap size={25} />
            </span>
            <span>Campus<span className="brand-highlight">Connect</span></span>
          </Link>
        </div>

        <nav className="navbar-links">
          {!user ? (
            <>
              <NavLink to="/" className="nav-link">Home</NavLink>
              <a href="#features" className="nav-link">Features</a>
              <a href="#about" className="nav-link">About</a>
              <Link to="/login" className="nav-login">Login</Link>
              <Link to="/register" className="btn btn-primary nav-register">
                Get Started
              </Link>
            </>
          ) : (
            <>
              <span className="navbar-user">
                <UserCircle size={19} />
                {user.name}
              </span>
              <button className="nav-logout" onClick={handleLogout}>
                <LogOut size={17} /> Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
