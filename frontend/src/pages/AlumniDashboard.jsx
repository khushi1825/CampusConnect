
import { GraduationCap, Users, Briefcase, CalendarDays } from "lucide-react";

function AlumniDashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome">
        <h1>Welcome to Campus Connect!</h1>
        <p>Stay connected with your college and help the next generation grow.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <GraduationCap size={28} />
          <h3>Placement Support</h3>
          <p>Share career guidance and placement experiences.</p>
        </div>

        <div className="stat-card">
          <Users size={28} />
          <h3>Connect with Students</h3>
          <p>Guide students and connect with your juniors.</p>
        </div>

        <div className="stat-card">
          <Briefcase size={28} />
          <h3>Career Opportunities</h3>
          <p>Share relevant job opportunities with students.</p>
        </div>

        <div className="stat-card">
          <CalendarDays size={28} />
          <h3>Campus Events</h3>
          <p>Stay updated with activities and alumni events.</p>
        </div>
      </div>
    </div>
  );
}

export default AlumniDashboard;
