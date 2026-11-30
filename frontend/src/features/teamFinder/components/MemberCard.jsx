
import SkillTag from "./SkillTag";

function MemberCard({ member }) {
  const initials = member.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="member-card">
      <div className="member-avatar">
        {member.profileImage ? (
          <img src={member.profileImage} alt={member.name} />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      <div className="member-info">
        <h3 className="member-name">{member.name}</h3>
        <p className="member-role">{member.role}</p>

        <div className="member-skills">
          {member.skills?.map((skill) => (
            <SkillTag key={skill} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MemberCard;
