import "../styles/Experience.css";

function Experience({ data, onChange, isSubmitted }) {
  if (isSubmitted) {
    return (
      <div className="section">
        <h2>Experience</h2>
        <p><strong>Company:</strong> {data.company}</p>
        <p><strong>Position:</strong> {data.position}</p>
        <p><strong>Main Responsibilities:</strong> {data.tasks}</p>
        <p><strong>Worked from:</strong> {data.from} <strong>to</strong> {data.until}</p>
      </div>
    );
  }

  return (
    <div className="section">
      <h2>Experience</h2>
      <input
        type="text"
        placeholder="Company name"
        value={data.company}
        onChange={(e) => onChange({ ...data, company: e.target.value })}
      />
      <input
        type="text"
        placeholder="Position title"
        value={data.position}
        onChange={(e) => onChange({ ...data, position: e.target.value })}
      />
      <textarea
        placeholder="Main responsibilities"
        value={data.tasks}
        onChange={(e) => onChange({ ...data, tasks: e.target.value })}
      />
      <input
        type="text"
        placeholder="From (e.g. 2021)"
        value={data.from}
        onChange={(e) => onChange({ ...data, from: e.target.value })}
      />
      <input
        type="text"
        placeholder="Until (e.g. 2024)"
        value={data.until}
        onChange={(e) => onChange({ ...data, until: e.target.value })}
      />
    </div>
  );
}

export default Experience;
