function ProgressBar({ value }) {
  return <div className="learning-progress-track" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${value}%` }} /></div>;
}

export default ProgressBar;
