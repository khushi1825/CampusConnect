function CircleMemberCard({ circle, onJoin, onOpen }) {
  return (
    <article className="learning-card">
      <div className="learning-circle-heading"><span className="learning-circle-icon" aria-hidden="true">♧</span><span className="learning-card-category">{circle.topic}</span></div>
      <h3>{circle.name}</h3>
      <p>{circle.description}</p>
      <span className="learning-card-meta">{circle.members}/{circle.max} members · {circle.schedule}</span>
      <div className="learning-card-footer"><div className="learning-card-footer-actions">
        <button className="learning-secondary-button" onClick={onOpen}>View circle</button>
        <button onClick={onJoin}>{circle.joined ? "Joined" : "Join circle"}</button>
      </div></div>
    </article>
  );
}

export default CircleMemberCard;
