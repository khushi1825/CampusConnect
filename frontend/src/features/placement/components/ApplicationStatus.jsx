function ApplicationStatus({ status }) {
  const className = status?.toLowerCase().replace(/\s+/g, "-");

  return (
    <span className={`plc-status plc-status-${className}`}>
      {status}
    </span>
  );
}

export default ApplicationStatus;