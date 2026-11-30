
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  BookOpen,
  CalendarDays,
  UserCircle,
  X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sidebar({ open, onClose }) {
  const { user } = useAuth();

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Placements", path: "/placements", icon: BriefcaseBusiness },
    { name: "Team Finder", path: "/teams", icon: Users },
    { name: "Learning Circles", path: "/learning", icon: BookOpen },
    { name: "Events", path: "/events", icon: CalendarDays }
  ];

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-heading">
          <div>
            <p className="sidebar-label">MAIN MENU</p>
          </div>
          <button className="icon-button sidebar-close" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
                onClick={onClose}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="profile-avatar">
              {user?.name?.charAt(0) || "U"}
            </div>
            <div>
              <strong>{user?.name || "Campus User"}</strong>
              <span>{user?.role || "Student"}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
