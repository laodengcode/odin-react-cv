import "../styles/GeneralInfo.css";

function GeneralInfo({ data, onChange, isSubmitted }) {
  if (isSubmitted) {
    return (
      <div className="section">
        <h2>General Information</h2>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Phone:</strong> {data.phone}</p>
      </div>
    );
  }

  return (
    <div className="section">
      <h2>General Information</h2>
      <input
        type="text"
        placeholder="Full name"
        value={data.name}
        onChange={(e) => onChange({ ...data, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email address"
        value={data.email}
        onChange={(e) => onChange({ ...data, email: e.target.value })}
      />
      <input
        type="tel"
        placeholder="Phone number"
        value={data.phone}
        onChange={(e) => onChange({ ...data, phone: e.target.value })}
      />
    </div>
  );
}

export default GeneralInfo;
