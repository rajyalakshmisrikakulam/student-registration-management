import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");

  function registerStudent(e) {
    e.preventDefault();

    if (!name.trim() || !roll.trim() || !email.trim()) {
      alert("Please enter all details");
      return;
    }

    setStudents([
      ...students,
      { id: Date.now(), name, roll, email }
    ]);

    setName("");
    setRoll("");
    setEmail("");
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  function editStudent(student) {
    setName(student.name);
    setRoll(student.roll);
    setEmail(student.email);
    deleteStudent(student.id);
  }

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.roll.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Registration</h1>

      <form onSubmit={registerStudent}>
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Register Student</button>
      </form>

      <input
        placeholder="Search by name or roll number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Registered Students</h2>

      {filtered.map((student) => (
        <div className="student" key={student.id}>
          <div>
            <strong>{student.name}</strong>
            <p>{student.roll} | {student.email}</p>
          </div>

          <button onClick={() => editStudent(student)}>
            Edit
          </button>

          <button onClick={() => deleteStudent(student.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;