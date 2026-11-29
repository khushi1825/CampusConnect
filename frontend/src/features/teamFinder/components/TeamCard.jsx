
import SkillTag from "./SkillTag";

function TeamCard({ team, onViewDetails, onJoinTeam }) {
  const filledSlots = team.members.length;
  const totalSlots = team.maxMembers;
  const availableSlots = totalSlots - filledSlots;

  return (
    <div className="team-card">
      <div className="team-card-header">
        <div className="team-icon">
          {team.name.charAt(0).toUpperCase()}
        </div>

        <span
          className={`team-status ${
            team.status === "Recruiting" ? "status-open" : "status-closed"
          }`}
        >
          {team.status}
        </span>
      </div>

      <div className="team-card-content">
        <span className="team-category">{team.category}</span>

        <h3 className="team-name">{team.name}</h3>

        <p className="team-tagline">{team.tagline}</p>

        <p className="team-description">{team.description}</p>

        <div className="team-skills">
          {team.skills.slice(0, 4).map((skill) => (
            <SkillTag key={skill} skill={skill} />
          ))}

          {team.skills.length > 4 && (
            <span className="more-skills">
              +{team.skills.length - 4}
            </span>
          )}
        </div>

        <div className="team-card-stats">
          <div>
            <span className="stat-label">Team members</span>
            <strong>{filledSlots}/{totalSlots}</strong>
          </div>

          <div>
            <span className="stat-label">Open positions</span>
            <strong>{availableSlots}</strong>
          </div>
        </div>

        <div className="team-owner">
          <span className="owner-avatar">
            {team.ownerName.charAt(0)}
          </span>
          <span>
            Created by <strong>{team.ownerName}</strong>
          </span>
        </div>
      </div>

      <div className="team-card-actions">
        <button
          className="btn-secondary"
          onClick={() => onViewDetails?.(team.id)}
        >
          View Details
        </button>

        <button
          className="btn-primary"
          disabled={team.status !== "Recruiting" || availableSlots <= 0}
          onClick={() => onJoinTeam?.(team.id)}
        >
          Join Team
        </button>
      </div>
    </div>
  );
}

export default TeamCard;
