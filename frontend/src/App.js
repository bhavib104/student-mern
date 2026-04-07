import { useState } from 'react';
import AddStudent from './components/AddStudent';
import ViewStudents from './components/ViewStudents';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => setRefresh(!refresh);

  return (
    <div className="app">
      <header className="header">
        <h1>🎓 Student Portfolio</h1>
        <p>Manage your student records easily</p>
      </header>
      <div className="container">
        <AddStudent onAdd={triggerRefresh} />
        <ViewStudents refresh={refresh} />
      </div>
    </div>
  );
}

export default App;