import { useEffect, useState } from 'react';
import axios from 'axios';

function ViewStudents({ refresh }) {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get('http://localhost:3000/student/view');
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      await axios.delete(`http://localhost:3000/student/delete/${id}`);
      fetchStudents();
    }
  };

  useEffect(() => { fetchStudents(); }, [refresh]);

  return (
    <div className="view-card">
      <div className="view-header">
        <h2>📋 All Students</h2>
        <button className="btn-refresh" onClick={fetchStudents}>🔄 Refresh</button>
      </div>

      {students.length === 0 ? (
        <p className="no-students">No students found. Add one above!</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, index) => (
              <tr key={s._id}>
                <td>{index + 1}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>
                  <button className="btn-delete" onClick={() => deleteStudent(s._id)}>
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewStudents;