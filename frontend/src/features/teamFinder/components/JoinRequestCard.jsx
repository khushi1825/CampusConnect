
import SkillTag from "./SkillTag";

function JoinRequestCard({ request, onAccept, onReject }) {
  const initials = request.userName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="join-request-card">
      <div className="request-user">
        <div className="request-avatar">{initials}</div>

        <div className="request-user-info">
          <h3>{request.userName}</h3>
          <p>
            {request.department} · {request.year}
          </p>
        </div>

        <span className="request-status">
          {request.status}
        </span>
      </div>

      <div className="request-team">
        Requested to join <strong>{request.teamName}</strong>
      </div>

      <p className="request-message">{request.message}</p>

      <div className="request-skills">
        <span className="request-label">Skills</span>

        <div className="request-skill-list">
          {request.skills.map((skill) => (
            <SkillTag key={skill} skill={skill} />
          ))}
        </div>
      </div>

      {request.status === "Pending" && (
        <div className="request-actions">
          <button
            className="request-reject-btn"
            onClick={() => onReject?.(request.id)}
          >
            Reject
          </button>

          <button
            className="request-accept-btn"
            onClick={() => onAccept?.(request.id)}
          >
            Accept Request
          </button>
        </div>
      )}
    </div>
  );
}

export default JoinRequestCard;
