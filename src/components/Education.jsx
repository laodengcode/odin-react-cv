import "../styles/Education.css";

function Education({ data, onChange, isSubmitted }) {
  if (isSubmitted) {
    return (
      <div className="section">
        <h2>Education</h2>
        <p><strong>School:</strong> {data.school}</p>
        <p><strong>Field of Study:</strong> {data.study}</p>
        <p><strong>Date of Study:</strong> {data.date}</p>
      </div>
    );
  }

  return (
    <div className="section">
      <h2>Education</h2>
      <input
        type="text"
        placeholder="School name"
        value={data.school}
        onChange={(e) => onChange({ ...data, school: e.target.value })}
      />
      <input
        type="text"
        placeholder="Title of study"
        value={data.study}
        onChange={(e) => onChange({ ...data, study: e.target.value })}
      />
      <input
        type="text"
        placeholder="Date of study"
        value={data.date}
        onChange={(e) => onChange({ ...data, date: e.target.value })}
      />
    </div>
  );
}

export default Education;
