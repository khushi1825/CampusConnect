function EligibilityBadge({ value }) {
  return (
    <span className="plc-eligibility">
      <span className="plc-eligibility-dot"></span>
      {value}
    </span>
  );
}

export default EligibilityBadge;