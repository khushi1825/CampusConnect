function CircleDetails({ circle, onBack, onJoin }) {
  if (!circle) return <section className="learning-card learning-detail-card"><h2>Circle not found</h2><button onClick={onBack}>Back to circles</button></section>;

  return (
    <section className="learning-card learning-detail-card">
      <div><button className="learning-secondary-button" onClick={onBack}>← Back to circles</button></div>
      <span className="learning-card-category">{circle.topic}</span>
      <h2>{circle.name}</h2>
      <p>{circle.description}</p>
      <p className="learning-card-meta">{circle.members}/{circle.max} members · {circle.schedule}</p>
      <h3>What you’ll do together</h3>
      <ul><li>Set a shared learning goal</li><li>Meet regularly and share progress</li><li>Ask questions and exchange feedback</li></ul>
      <div><button onClick={onJoin}>{circle.joined ? "Leave circle" : "Join circle"}</button></div>
    </section>
  );
}

export default CircleDetails;
