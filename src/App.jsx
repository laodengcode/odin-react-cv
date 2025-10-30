import React, { useState } from "react";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import "./App.css";

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [education, setEducation] = useState({
    school: "",
    study: "",
    date: "",
  });

  const [experience, setExperience] = useState({
    company: "",
    position: "",
    tasks: "",
    from: "",
    until: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleEdit = () => setIsSubmitted(false);
  const title =isSubmitted ? generalInfo.name + "'s CV" : "🧾 CV Generator" 
  return (
    <div className="App">
      <h1>{title}</h1>
      <GeneralInfo
        data={generalInfo}
        onChange={setGeneralInfo}
        isSubmitted={isSubmitted}
      />

      <Education
        data={education}
        onChange={setEducation}
        isSubmitted={isSubmitted}
      />

      <Experience
        data={experience}
        onChange={setExperience}
        isSubmitted={isSubmitted}
      />

      <div className="buttons">
        {!isSubmitted ? (
          <button onClick={handleSubmit}>Submit</button>
        ) : (
          <button onClick={handleEdit}>Edit</button>
        )}
      </div>
    </div>
  );
}

export default App;
