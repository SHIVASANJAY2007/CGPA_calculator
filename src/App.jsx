import React, { useState } from "react";
import "./App.css";

function CGPACalculator() {
  const subjects = [
    "User Interface Technology",
    "Python",
    "Data Structures",
    "English",
    "Maths", 
  ];

  const [grades, setGrades] = useState(Array(subjects.length).fill(""));
  const [cgpa, setCGPA] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (index, value) => {
    const newGrades = [...grades];
    newGrades[index] = value;
    setGrades(newGrades);
    setError("");
  };

  const calculateCGPA = () => {

    if (grades.includes("")) {
      setError("Please select grades for all subjects.");
      setCGPA(null);
      return;
    }

    const gradePoints = {
      C: 5,
      B: 6,
      "B+": 7,
      A: 8,
      "A+": 9,
      O: 10,
    };

    const totalPoints = grades.reduce(
      (acc, grade) => acc + (gradePoints[grade] || 0),
      0
    );

    const calculatedCGPA = totalPoints / subjects.length;
    setCGPA(calculatedCGPA.toFixed(2));
  };

  return (
    <div className="container">
      <h2>CGPA Calculator</h2>
      {subjects.map((subject, index) => (
        <div key={index} className="subject">
          <label>{subject}:</label>
          <select
            value={grades[index]}
            onChange={(e) => handleChange(index, e.target.value)}
          >
            <option value="">Select Grade</option>
            <option value="O">O</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="C">C</option>
          </select>
        </div>
      ))}
      {error && <p>{error}</p>}
      <button onClick={calculateCGPA}>Calculate CGPA</button>
      {cgpa !== null && <h3>Your CGPA: {cgpa}</h3>}
    </div>
  );
}

export default CGPACalculator;