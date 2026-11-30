
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  BookOpen,
  CalendarDays,
  ArrowRight,
  Clock,
  Bell,
    GraduationCap,
  Sparkles
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { studentDashboardData } from "../data/dashboardData";

function StudentDashboard() {
  const { stats, activities, announcements } = studentDashboardData;

  return (
    <div className="dashboard-page">
      <PageHeader
        title="Student Dashboard"
        description="Here's what's happening in your campus community."
      />

      <div className="welcome-banner">
        <div>
          <span><Sparkles size={15} /> YOUR CAMPUS SPACE</span>
          <h2>Welcome to Campus Connect!</h2>
          <p>Discover opportunities, collaborate and make progress today.</p>
        </div>
        <GraduationDecoration />
      </div>

      <div className="stats-grid">
        <StatCard
          title="Placement Opportunities"
          value={stats.placements}
          description="Available opportunities"
          icon={BriefcaseBusiness}
          color="purple"
        />
        <StatCard
          title="Active Teams"
          value={stats.teams}
          description="Teams to explore"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Learning Circles"
          value={stats.circles}
          description="Communities to join"
          icon={BookOpen}
          color="orange"
        />
        <StatCard
          title="Upcoming Events"
          value={stats.events}
          description="Events on campus"
          icon={CalendarDays}
          color="green"
        />
      </div>

      <div className="dashboard-columns">
        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Your latest campus updates</p>
            </div>
            <Clock size={19} />
          </div>

          <div className="activity-list">
            {activities.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-icon ${activity.color}`}>
                  <activity.Icon size={19} />
                </div>
                <div className="activity-details">
                  <strong>{activity.title}</strong>
                  <p>{activity.description}</p>
                  <span>{activity.time}</span>
                </div>
                <StatusBadge status={activity.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Announcements</h3>
              <p>Important campus information</p>
            </div>
            <Bell size={19} />
          </div>

          <div className="announcement-list">
            {announcements.map((item) => (
              <div className="mini-announcement" key={item.id}>
                <span className="announcement-date">{item.date}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <Link to="/events" className="panel-link">
            View all updates <ArrowRight size={16} />
          </Link>
        </section>
      </div>

      <section className="quick-access-section">
        <div className="panel-heading">
          <div>
            <h3>Explore Campus Connect</h3>
            <p>Jump into the spaces that matter to you.</p>
          </div>
        </div>

        <div className="quick-access-grid">
          <QuickLink to="/placements" icon={BriefcaseBusiness} title="Placements" text="Explore career opportunities" />
          <QuickLink to="/teams" icon={Users} title="Team Finder" text="Find your project teammates" />
          <QuickLink to="/learning" icon={BookOpen} title="Learning Circles" text="Learn and grow together" />
          <QuickLink to="/events" icon={CalendarDays} title="Campus Events" text="Discover what's happening" />
        </div>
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

function GraduationDecoration() {
  return (
    <div className="welcome-decoration">
      <GraduationCap size={65} />
    </div>
  );
}

export default StudentDashboard;
