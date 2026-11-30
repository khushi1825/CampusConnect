function ResourceCard({ resource, onOpen }) {
  return (
    <button className="learning-card learning-resource-card" onClick={onOpen}>
      <span className="learning-resource-icon" aria-hidden="true">▤</span>
      <span className="learning-resource-copy"><strong>{resource.title}</strong><small>{resource.type} · {resource.time}</small></span>
      <span className="learning-resource-arrow" aria-hidden="true">↗</span>
    </button>
  );
}

export default ResourceCard;
