import { useState } from "react";
import { initialGoals, circles as seed, resources } from "../data/learningData";
import LearningGoals from "./LearningGoals";
import LearningCircles from "./LearningCircles";
import LearningResources from "./LearningResources";
import CircleDetails from "./CircleDetails";

function LearningHome() {
  const [goals, setGoals] = useState(initialGoals);
  const [groups, setGroups] = useState(seed);
  const [activeCircle, setActiveCircle] = useState(null);

  const addGoal = () => {
    const title = window.prompt("What would you like to learn?");
    if (title?.trim()) {
      setGoals((current) => [
        { id: Date.now(), title: title.trim(), category: "Personal growth", due: "Set your pace", done: 0, total: 5 },
        ...current
      ]);
    }
  };

  const updateProgress = (id) => {
    setGoals((current) => current.map((goal) =>
      goal.id === id ? { ...goal, done: Math.min(goal.total, goal.done + 1) } : goal
    ));
  };

  const toggleMembership = (id) => {
    setGroups((current) => current.map((circle) =>
      circle.id === id
        ? { ...circle, joined: !circle.joined, members: circle.members + (circle.joined ? -1 : 1) }
        : circle
    ));
  };

  const showDetails = (item) => window.alert(item.title || item.name);
  const completedTasks = goals.reduce((total, goal) => total + goal.done, 0);
  const joinedCircles = groups.filter((circle) => circle.joined).length;

  return (
    <div className="learning-page">
      <header className="learning-page-header">
        <div>
          <p className="learning-eyebrow">YOUR LEARNING SPACE</p>
          <h1>Good morning, Manya <span aria-hidden="true">✳</span></h1>
          <p className="learning-intro">You’re building something great. Keep that learning streak alive!</p>
        </div>
        <button className="learning-primary-button" onClick={addGoal}><span aria-hidden="true">＋</span> Set a new goal</button>
      </header>

      <section className="learning-stats" aria-label="Learning summary">
        <article className="learning-stat-card"><span>Active goals</span><strong>{goals.length}</strong></article>
        <article className="learning-stat-card"><span>Learning circles</span><strong>{joinedCircles}</strong></article>
        <article className="learning-stat-card"><span>Learning streak</span><strong>6 days <span aria-hidden="true">↗</span></strong></article>
        <article className="learning-stat-card"><span>Tasks completed</span><strong>{completedTasks}</strong></article>
      </section>

      <section className="learning-activity" aria-label="Weekly learning activity">
        <div><strong>You’re showing up!</strong><p>3.5 hours of focused learning this week.</p></div>
        <div className="learning-weekly-rhythm" aria-label="Weekly rhythm">
          <span>Weekly rhythm</span>
          <div aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      </section>

      <LearningGoals goals={goals} onAdd={addGoal} onOpen={showDetails} onProgress={updateProgress} />
      {activeCircle ? (
        <CircleDetails circle={activeCircle} onBack={() => setActiveCircle(null)} onJoin={() => toggleMembership(activeCircle.id)} />
      ) : (
        <LearningCircles circles={groups} onJoin={toggleMembership} onOpen={setActiveCircle} />
      )}
      <LearningResources resources={resources} onOpen={showDetails} />
    </div>
  );
}

export default LearningHome;
