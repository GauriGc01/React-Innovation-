import React, { useState } from "react";
import "./StudentManagement.css";

export default function StudentManagement() {
  // Initial student data
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Gauri GC",
      email: "gauri@gmail.com",
      course: "BCA",
      semester: "6th",
    },
    {
      id: 2,
      name: "Ram Sharma",
      email: "ram@gmail.com",
      course: "BIM",
      semester: "4th",
    },
    {
      id: 3,
      name: "Sita Thapa",
      email: "sita@gmail.com",
      course: "BCA",
      semester: "5th",
    },
  ]);

  // Store form input
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    semester: "",
  });

  // Store selected student
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Control popup visibility
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // Store editing student ID
  const [editId, setEditId] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open Add Student popup
  const handleAdd = () => {
    setFormData({
      name: "",
      email: "",
      course: "",
      semester: "",
    });

    setEditId(null);
    setShowForm(true);
  };

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      // Update existing student
      setStudents(
        students.map((student) =>
          student.id === editId ? { ...student, ...formData } : student,
        ),
      );
    } else {
      // Add new student
      const newStudent = {
        id: students.length + 1,
        ...formData,
      };

      setStudents([...students, newStudent]);
    }

    setShowForm(false);
    setEditId(null);
  };

  // Open Edit Student popup
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      semester: student.semester,
    });

    setEditId(student.id);
    setShowForm(true);
    setShowDetails(false);
  };

  // Delete student
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));

      setShowDetails(false);
    }
  };

  // View individual student details
  const handleView = (student) => {
    setSelectedStudent(student);
    setShowDetails(true);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Student Management System</h1>

        <button className="add-btn" onClick={handleAdd}>
          + Add Student
        </button>
      </div>

      <h2>Students List ({students.length})</h2>

      {/* Students Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>{student.email}</td>

                <td>{student.course}</td>

                <td>{student.semester}</td>

                <td>
                  <button
                    className="view-btn"
                    onClick={() => handleView(student)}
                  >
                    View
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No students found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Add / Edit Student Popup */}
      {showForm && (
        <div className="overlay">
          <div className="popup">
            <h2>{editId !== null ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Enter student name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="course"
                placeholder="Enter course"
                value={formData.course}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="semester"
                placeholder="Enter semester"
                value={formData.semester}
                onChange={handleChange}
                required
              />

              <div className="popup-buttons">
                <button type="submit" className="add-btn">
                  {editId !== null ? "Update" : "Save"}
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Details Popup */}
      {showDetails && selectedStudent && (
        <div className="overlay">
          <div className="popup">
            <h2>Student Details</h2>

            <p>
              <strong>ID:</strong> {selectedStudent.id}
            </p>
            <p>
              <strong>Name:</strong> {selectedStudent.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedStudent.email}
            </p>
            <p>
              <strong>Course:</strong> {selectedStudent.course}
            </p>
            <p>
              <strong>Semester:</strong> {selectedStudent.semester}
            </p>

            <div className="popup-buttons">
              <button
                className="edit-btn"
                onClick={() => handleEdit(selectedStudent)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(selectedStudent.id)}
              >
                Delete
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowDetails(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
