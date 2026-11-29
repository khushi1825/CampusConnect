
import { Link } from "react-router-dom";
import {
  Users,
  BriefcaseBusiness,
  CalendarDays,
  Bell,
  ArrowRight,
  Settings,
  GraduationCap
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { adminDashboardData } from "../data/dashboardData";

function AdminDashboard() {
  const { stats, updates } = adminDashboardData;

  return (
    <div className="dashboard-page">
      <PageHeader
        title="Admin Dashboard"
        description="Manage campus activities and monitor the Campus Connect ecosystem."
      />

      <div className="welcome-banner admin-banner">
        <div>
          <span><Settings size={16} /> ADMINISTRATION</span>
          <h2>Campus overview</h2>
          <p>Keep your campus community informed and connected.</p>
        </div>
        <GraduationCap size={65} />
      </div>

      <div className="stats-grid">
        <StatCard title="Registered Users" value={stats.users} icon={Users} color="purple" />
        <StatCard title="Placement Posts" value={stats.placements} icon={BriefcaseBusiness} color="blue" />
        <StatCard title="Campus Events" value={stats.events} icon={CalendarDays} color="orange" />
        <StatCard title="Announcements" value={stats.announcements} icon={Bell} color="green" />
      </div>

      <section className="dashboard-panel dashboard-section-gap">
        <div className="panel-heading">
          <div>
            <h3>Management shortcuts</h3>
            <p>Access different campus management sections.</p>
          </div>
        </div>

        <div className="quick-access-grid">
          <QuickLink to="/events" icon={CalendarDays} title="Manage Events" text="Create and manage campus events." />
          <QuickLink to="/placements" icon={BriefcaseBusiness} title="Placements" text="Review placement information." />
          <QuickLink to="/teams" icon={Users} title="Team Finder" text="Explore student teams." />
          <QuickLink to="/learning" icon={GraduationCap} title="Learning Circles" text="Explore learning communities." />
        </div>
      </section>

      <section className="dashboard-panel dashboard-section-gap">
        <div className="panel-heading">
          <div>
            <h3>Recent platform updates</h3>
            <p>Latest activity across the platform.</p>
          </div>
        </div>

        {updates.map((item) => (
          <div className="alumni-opportunity" key={item.id}>
            <div>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
            <span>{item.date}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function QuickLink({ to, icon: Icon, title, text }) {
  return (
    <Link to={to} className="quick-link-card">
      <div><Icon size={22} /></div>
      <h4>{title}</h4>
      <p>{text}</p>
      <ArrowRight size={17} className="quick-arrow" />
    </Link>
  );
}

export default AdminDashboard;
