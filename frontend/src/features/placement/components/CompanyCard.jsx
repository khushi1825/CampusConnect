function CompanyCard({ company, color }) {
  return (
    <div className="plc-company-card">
      <div
        className="plc-company-logo"
        style={{ backgroundColor: color }}
      >
        {company.charAt(0)}
      </div>

      <div>
        <h3>{company}</h3>
        <p>Recruiting company</p>
      </div>
    </div>
  );
}

export default CompanyCard;