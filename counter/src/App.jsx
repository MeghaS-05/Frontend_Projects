import './App.css';
import { useState } from 'react';

function App(){
  const [count, setCount] = useState(0);

  return(
    <div className="counter-container">
      <h1>React Counter</h1>
      <h2>{count}</h2>
      <div className="buttons">
        <button onClick={()=>setCount(count-1)}>Decrease</button>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <button onClick={()=>setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default App;