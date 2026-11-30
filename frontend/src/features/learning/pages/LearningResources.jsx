import ResourceCard from "../components/ResourceCard";

function LearningResources({ resources, onOpen }) {
  return (
    <section className="learning-section" id="resources">
      <div className="learning-section-header"><div><p className="learning-section-eyebrow">KEEP GROWING</p><h2>Picked for your learning</h2></div></div>
      <div className="learning-grid">{resources.map((resource) => <ResourceCard key={resource.id} resource={resource} onOpen={() => onOpen(resource)} />)}</div>
    </section>
  );
}

export default LearningResources;
