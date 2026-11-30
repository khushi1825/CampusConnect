import ProgressBar from "./ProgressBar";

function GoalCard({ goal, onOpen, onProgress }) {
  const progress = Math.round((goal.done / goal.total) * 100);
  const isComplete = goal.done >= goal.total;
  return (
    <article className="learning-card">
      <span className="learning-card-category">{goal.category}</span>
      <h3>{goal.title}</h3>
      <div className="learning-card-progress-copy"><span>{goal.done} of {goal.total} tasks</span><strong>{progress}%</strong></div>
      <ProgressBar value={progress} />
      <div className="learning-card-footer">
        <span className="learning-card-meta">Target date: {goal.due}</span>
        <div className="learning-card-footer-actions">
          <button onClick={onProgress} disabled={isComplete}>{isComplete ? "Complete" : "Complete next task"}</button>
          <button className="learning-secondary-button" onClick={onOpen}>Details ↗</button>
        </div>
      </div>
    </article>
  );
}

export default GoalCard;
