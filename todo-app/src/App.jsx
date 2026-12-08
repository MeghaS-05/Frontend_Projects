
import { useState } from 'react';
import './App.css';

function App() {
    const [darkMode, setDarkMode] = useState(false);
  return (
    <div className={`app ${darkMode?'dark':'light'}`}>
        <div className="todo-container">
            <button className='theme-toggle' onClick={()=>setDarkMode(!darkMode)}>{darkMode?'Light Mode':'Dark Mode'}</button>
      <h1>My Todo App</h1>

      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter your task..."
        />
        <button>Add Task</button>
      </div>

      <div className="todo-list">
        <div className="todo-item">
          <span>Learn React</span>
          <button>Delete</button>
        </div>

        <div className="todo-item">
          <span>Build Todo App</span>
          <button>Delete</button>
        </div>
      </div>
    </div>
    </div>
  );
}

export default App;
