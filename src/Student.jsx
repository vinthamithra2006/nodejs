import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Student() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("Computer Science");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <Navbar />

      <main style={{ maxWidth: "450px", margin: "40px auto", padding: "25px", border: "1px solid #ddd", borderRadius: "8px" }}>
        <h2 style={{ textAlign: "center", color: "#1e3a8a" }}>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label>Student Name:</label><br />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter full name"
              style={{ width: "100%", padding: "8px", marginTop: "5px", boxSizing: "border-box" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Register / Roll Number:</label><br />
            <input
              type="text"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              required
              placeholder="Eg: 24CS101"
              style={{ width: "100%", padding: "8px", marginTop: "5px", boxSizing: "border-box" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Email ID:</label><br />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="student@example.com"
              style={{ width: "100%", padding: "8px", marginTop: "5px", boxSizing: "border-box" }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Department:</label><br />
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            >
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Master Of Computer Application">Master Of Computer Application</option>
            

            </select>
          </div>

          <button
            type="submit"
            style={{ width: "100%", padding: "10px", backgroundColor: "#1e3a8a", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "16px" }}
          >
            Register Student
          </button>
        </form>

        {submitted && (
          <div style={{ marginTop: "20px", padding: "12px", backgroundColor: "#dcfce7", color: "#166534", borderRadius: "5px" }}>
            <strong>Registration Successful!</strong>
            <p style={{ margin: "5px 0 0" }}>Name: {name} ({rollNo}) - {department}</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Student;
