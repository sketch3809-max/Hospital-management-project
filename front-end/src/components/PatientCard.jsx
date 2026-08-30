function PatientCard({ title, value }) {
  return (
    <div className="patient-card">

      <h3>{title}</h3>

      <h2>{value}</h2>

    </div>
  );
}

export default PatientCard;