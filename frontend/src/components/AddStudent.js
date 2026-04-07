import { useState } from 'react';
import axios from 'axios';

function AddStudent({ onAdd }) {
  const [form, setForm] = useState({ name: '', email: '', course: '' });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.course) {
      alert('Please fill all fields!');
      return;
    }
    await axios.post('http://localhost:3000/student/add', form);
    alert('Student Added Successfully!');
    setForm({ name: '', email: '', course: '' });
    onAdd();
  };

  return (
    <div className="add-card">
      <h2>➕ Add New Student</h2>
      <div className="form-group">
        <input
          placeholder="👤 Student Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="📧 Email Address"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="📚 Course Name"
          value={form.course}
          onChange={e => setForm({ ...form, course: e.target.value })}
        />
      </div>
      <button className="btn-add" onClick={handleSubmit}>
        Add Student
      </button>
    </div>
  );
}

export default AddStudent;