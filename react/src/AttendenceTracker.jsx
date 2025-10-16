import React, { useState, useMemo } from "react";

function AttendanceTracker() {
  const students = ["Alice", "Bob", "Charlie", "David", "Eva"];
  
  const [attendance, setAttendance] = useState(() => 
    students.reduce((acc, student) => {
      acc[student] = false;
      return acc;
    }, {})
  );

  const presentCount = useMemo(() => {
    return Object.values(attendance).filter(Boolean).length;
  }, [attendance]);

  const handleCheckboxChange = (name) => {
    setAttendance(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleResetAll = () => {
    setAttendance(students.reduce((acc, student) => {
      acc[student] = false;
      return acc;
    }, {}));
  };

  const handleMarkAllPresent = () => {
    setAttendance(students.reduce((acc, student) => {
      acc[student] = true;
      return acc;
    }, {}));
  };

  return (
    <div className="attendance-container">
      <h2 className="attendance-title">Attendance Tracker</h2>
      
      <div className="button-group">
        <button onClick={handleMarkAllPresent} className="btn btn-primary">
          Mark All Present
        </button>
        <button onClick={handleResetAll} className="btn btn-secondary">
          Reset All
        </button>
      </div>

      <ul className="students-list">
        {students.map((name) => (
          <li key={name} className={`student-item ${attendance[name] ? 'present' : ''}`}>
            <label className="student-label">
              <input
                type="checkbox"
                checked={attendance[name] || false}
                onChange={() => handleCheckboxChange(name)}
                className="checkbox"
              />
              <span className="student-name">
                {name}
                {attendance[name] && <span className="present-badge">✓ Present</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="attendance-summary">
        <h3 className="summary-title">Total Present: {presentCount} / {students.length}</h3>
        <div className="attendance-percentage">
          {Math.round((presentCount / students.length) * 100)}% Attendance
        </div>
      </div>

      {presentCount === students.length && students.length > 0 && (
        <div className="success-message">🎉 All students are present!</div>
      )}
    </div>
  );
}

export default AttendanceTracker;