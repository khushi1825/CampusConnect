import GoalCard from "../components/GoalCard";

function LearningGoals({ goals, onAdd, onOpen, onProgress }) {
  return (
    <section className="learning-section" id="goals">
      <div className="learning-section-header">
        <div>
          <p className="learning-section-eyebrow">YOUR PLAN</p>
          <h2>Learning goals</h2>
          <p className="learning-section-description">Small steps add up to big progress.</p>
        </div>
        <button className="learning-secondary-button" onClick={onAdd}>＋ Add a goal</button>
      </div>
      <div className="learning-grid">
        {goals.map((goal) => <GoalCard key={goal.id} goal={goal} onOpen={() => onOpen(goal)} onProgress={() => onProgress(goal.id)} />)}
      </div>
    </section>
  );
}

export default LearningGoals;
