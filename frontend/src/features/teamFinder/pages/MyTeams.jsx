
import { useNavigate } from "react-router-dom";
import { useTeamFinder } from "../TeamFinderContext";
import { myTeamIds, currentUser } from "../data/teamData";
import "../styles/teamFinder.css";

function MyTeams() {
  const navigate = useNavigate();
  const { teams } = useTeamFinder();

  const myTeams = teams.filter(
    (team) =>
      myTeamIds.includes(team.id) ||
      team.ownerId === currentUser.id ||
      team.members.some((member) => member.id === currentUser.id)
  );

  return (
    <div className="my-teams-page">
      <div className="my-teams-header">
        <div>
          <span className="page-eyebrow">SMART TEAM FINDER</span>
          <h1>My Teams</h1>
          <p>
            Manage your teams, collaborate with members, and track
            your projects.
          </p>
        </div>

        <button
          className="my-teams-explore-btn"
          onClick={() => navigate("/teams")}
        >
          + Explore Teams
        </button>
      </div>

      <div className="my-teams-summary">
        <div className="my-teams-stat">
          <span>Total Teams</span>
          <h2>{myTeams.length}</h2>
        </div>

        <div className="my-teams-stat">
          <span>Teams Leading</span>
          <h2>
            {
              myTeams.filter(
                (team) => team.ownerId === currentUser.id
              ).length
            }
          </h2>
        </div>

        <div className="my-teams-stat">
          <span>Teams Joined</span>
          <h2>
            {
              myTeams.filter(
                (team) => team.ownerId !== currentUser.id
              ).length
            }
          </h2>
        </div>
      </div>

      <section className="my-teams-content">
        <div className="my-teams-section-heading">
          <h2>Your Teams</h2>
          <span>{myTeams.length} teams</span>
        </div>

        {myTeams.length > 0 ? (
          <div className="my-teams-grid">
            {myTeams.map((team) => {
              const isLeader = team.ownerId === currentUser.id;

              return (
                <div className="my-team-card" key={team.id}>
                  <div className="my-team-card-top">
                    <div className="my-team-icon">
                      {team.name.charAt(0)}
                    </div>

                    <span
                      className={`my-team-role ${
                        isLeader ? "leader-role" : "member-role"
                      }`}
                    >
                      {isLeader ? "Team Leader" : "Member"}
                    </span>
                  </div>

                  <span className="team-category">
                    {team.category}
                  </span>

                  <h3>{team.name}</h3>
                  <p className="my-team-description">
                    {team.tagline}
                  </p>

                  <div className="my-team-project">
                    <span>Current Project</span>
                    <strong>{team.projectName}</strong>
                  </div>

                  <div className="my-team-footer">
                    <span>
                      {team.members.length}/{team.maxMembers} Members
                    </span>

                    <button
                      onClick={() => navigate(`/teams/${team.id}`)}
                    >
                      View Team →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="my-teams-empty">
            <div className="my-teams-empty-icon">♧</div>
            <h3>You haven't joined any teams yet</h3>
            <p>
              Discover exciting projects and connect with students
              who share your interests.
            </p>

            <button onClick={() => navigate("/teams")}>
              Explore Teams
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default MyTeams;
