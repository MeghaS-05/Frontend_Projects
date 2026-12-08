import './App.css';
import { useState } from 'react';

function App(){
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  return(
    <div className={`app ${darkMode?'dark':'light'}`}>
    <div className="counter-container">
      <button className="theme-toggle" onClick={()=>setDarkMode(!darkMode)}>{darkMode?'Light Mode':'Dark Mode'}</button>
      <h1>React Counter</h1>
      <h2>{count}</h2>
      <div className="buttons">
        <button onClick={()=>setCount(count-1)}>Decrease</button>
        <button onClick={()=>setCount(0)}>Reset</button>
        <button onClick={()=>setCount(count+1)}>Increase</button>
      </div>
    </div>
    </div>
  );
}

export default App;