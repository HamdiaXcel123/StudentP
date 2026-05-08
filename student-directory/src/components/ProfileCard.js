// import "../App.css";
function ProfileCard({ student, toggleActive }) {
  return (
    <div className="profile-card">
      <h2>{student.name}</h2>
        <p>Track: {student.track}</p>
      <p>Bio: {student.bio}</p>
      <p>Skill Level: {student.skillLevel}</p>
      {student.isActive 
  ? <p style={{ color: "#00f7ff", fontWeight: "bold" }}>Status: Active</p> 
  : <p style={{ color: "#ff6b6b", fontWeight: "bold" }}>Status: Inactive</p>}
      <button onClick={() => toggleActive(student.id)}>
        {student.isActive ? "Deactivate" : "Activate"}
      </button>
    </div>
  );
}

export default ProfileCard;