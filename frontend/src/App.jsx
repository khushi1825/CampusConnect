
import { useState } from "react";

import {
  TeamHome,
  MyTeams,
  CreateTeam,
  TeamDetails,
  JoinRequests,
} from "./features/teamFinder";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("discover");
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const handleViewDetails = (teamId) => {
    setSelectedTeamId(teamId);
    setActivePage("details");
  };

  const handleJoinTeam = (teamId) => {
    alert("Your join request has been submitted!");
  };

  const handleCreateTeam = (newTeam) => {
    alert("Team created successfully!");
    console.log("New team:", newTeam);
    setActivePage("my-teams");
  };

  const renderPage = () => {
    switch (activePage) {
      case "discover":
        return (
          <TeamHome
            onViewDetails={handleViewDetails}
            onJoinTeam={handleJoinTeam}
          />
        );

      case "my-teams":
        return (
          <MyTeams
            onViewDetails={handleViewDetails}
            onExploreTeams={() => setActivePage("discover")}
          />
        );

      case "create":
        return (
          <CreateTeam
            onCreateTeam={handleCreateTeam}
            onCancel={() => setActivePage("discover")}
          />
        );

      case "details":
        return (
          <TeamDetails
            teamId={selectedTeamId}
            onJoinTeam={handleJoinTeam}
            onBack={() => setActivePage("discover")}
          />
        );

      case "requests":
        return <JoinRequests />;

      default:
        return <TeamHome onViewDetails={handleViewDetails} />;
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">C</div>
          <span>CampusConnect</span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <button
            className={activePage === "discover" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("discover")}
          >
            <span>⌕</span>
            Discover Teams
          </button>

          <button
            className={activePage === "my-teams" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("my-teams")}
          >
            <span>◫</span>
            My Teams
          </button>

          <button
            className={activePage === "create" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("create")}
          >
            <span>＋</span>
            Create Team
          </button>

          <button
            className={activePage === "requests" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("requests")}
          >
            <span>✉</span>
            Join Requests
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user-avatar">AG</div>
          <div>
            <strong>Arya Gupta</strong>
            <span>Student Account</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">CAMPUSCONNECT /</span>
            <strong>
              {activePage === "discover" && "Discover Teams"}
              {activePage === "my-teams" && "My Teams"}
              {activePage === "create" && "Create Team"}
              {activePage === "details" && "Team Details"}
              {activePage === "requests" && "Join Requests"}
            </strong>
          </div>

          <div className="topbar-profile">
            <span className="notification-icon">♧</span>
            <div className="topbar-avatar">AG</div>
          </div>
        </header>

        <div className="page-container">{renderPage()}</div>
      </main>
    </div>
  );
}

export default App;
