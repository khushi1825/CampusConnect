
import { useNavigate, useParams } from "react-router-dom";
import { useTeamFinder } from "../TeamFinderContext";
import { currentUser } from "../data/teamData";
import MemberCard from "../components/MemberCard";
import SkillTag from "../components/SkillTag";
import "../styles/teamFinder.css";

function TeamDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { teams, requests, addJoinRequest } = useTeamFinder();

  const team = teams.find((item) => item.id === id);

  if (!team) {
    return (
      <div className="team-details-empty">
        <h2>Team not found</h2>
        <p>The team you're looking for does not exist.</p>
        <button onClick={() => navigate("/teams")}>
          Go Back
        </button>
      </div>
    );
  }

  const availableSlots = Math.max(
    0,
    team.maxMembers - team.members.length
  );

  const handleJoinTeam = () => {
    if (team.ownerId === currentUser.id) {
      alert("You cannot send a request to your own team.");
      return;
    }

    if (
      team.members.some((member) => member.id === currentUser.id)
    ) {
      alert("You are already a member of this team.");
      return;
    }

    if (team.status !== "Recruiting" || availableSlots <= 0) {
      alert("This team is not accepting new members.");
      return;
    }

    const newRequest = {
      id: `request-${Date.now()}`,
      teamId: team.id,
      teamName: team.name,
      userId: currentUser.id,
      userName: currentUser.name,
      department: currentUser.department,
      year: currentUser.year,
      skills: currentUser.skills,
      message:
        "I would love to contribute to your project and become a part of your team.",
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };

    const success = addJoinRequest(newRequest);

    if (success) {
      alert("Your join request has been sent successfully!");
    } else {
      alert("You have already requested to join this team.");
    }
  };

  return (
    <div className="team-details-page">
      <button
        className="back-button"
        onClick={() => navigate("/teams")}
      >
        ← Back to Teams
      </button>

      <div className="details-hero">
        <div className="details-team-icon">
          {team.name.charAt(0)}
        </div>

        <div className="details-hero-content">
          <span className="team-category">{team.category}</span>
          <h1>{team.name}</h1>
          <p>{team.tagline}</p>
        </div>

        <span
          className={`team-status ${
            team.status === "Recruiting"
              ? "status-open"
              : "status-closed"
          }`}
        >
          {team.status}
        </span>
      </div>

      <div className="details-layout">
        <div className="details-main">
          <section className="details-section">
            <h2>About This Team</h2>
            <p>{team.description}</p>
          </section>

          <section className="details-section">
            <h2>Project Information</h2>

            <div className="project-info-box">
              <span className="project-info-label">
                Current Project
              </span>
              <h3>{team.projectName}</h3>
              <p>
                Collaborate with team members and contribute your
                skills to build this project.
              </p>
            </div>
          </section>

          <section className="details-section">
            <h2>Team Skills</h2>
            <div className="details-skills">
              {team.skills.map((skill) => (
                <SkillTag key={skill} skill={skill} />
              ))}
            </div>
          </section>

          <section className="details-section">
            <h2>Skills We're Looking For</h2>
            <div className="details-skills">
              {team.requiredSkills.map((skill) => (
                <SkillTag
                  key={skill}
                  skill={skill}
                  variant="required"
                />
              ))}
            </div>
          </section>

          <section className="details-section">
            <div className="details-section-heading">
              <h2>Team Members</h2>
              <span>{team.members.length} Members</span>
            </div>

            <div className="members-list">
              {team.members.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        </div>

        <aside className="details-sidebar">
          <div className="join-team-box">
            <h3>Team Overview</h3>

            <div className="overview-detail">
              <span>Team Leader</span>
              <strong>{team.ownerName}</strong>
            </div>

            <div className="overview-detail">
              <span>Team Size</span>
              <strong>
                {team.members.length}/{team.maxMembers}
              </strong>
            </div>

            <div className="overview-detail">
              <span>Open Positions</span>
              <strong>{availableSlots}</strong>
            </div>

            <div className="overview-detail">
              <span>Category</span>
              <strong>{team.category}</strong>
            </div>

            <button
              className="details-join-button"
              disabled={
                team.status !== "Recruiting" ||
                availableSlots <= 0 ||
                team.ownerId === currentUser.id ||
                team.members.some(
                  (member) => member.id === currentUser.id
                )
              }
              onClick={handleJoinTeam}
            >
              Join This Team
            </button>

            <p className="join-note">
              Send a request to the team leader to become a member.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default TeamDetails;
