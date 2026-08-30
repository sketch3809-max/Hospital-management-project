function DoctorCard({ name, specialization, experience }) {
  return (
    <div className="doctor-card">
      <h3>{name}</h3>
      <p>Specialization: {specialization}</p>
      <p>Experience: {experience}</p>
    </div>
  );
}

export default DoctorCard;