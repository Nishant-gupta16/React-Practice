function StudentCard(props) {
  return (
    <div className="student-card">
      <img
        src={props.img}
        alt="Student"
        className="student-img"
      />

      <h2>{props.user}</h2>

      <button className="history-btn">
        View History
      </button>
    </div>
  );
}

export default StudentCard;