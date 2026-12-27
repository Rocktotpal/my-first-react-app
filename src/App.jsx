import { useState } from "react";
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  function decreaseCount() {
    setCount(count - 1);
  }

  return (
    <div>
      <h1>My First React Project</h1>

      <h2>Count: {count}</h2>

      <button onClick={increaseCount}>Increase</button>

      <button onClick={decreaseCount}>Decrease</button>
    </div>
  );
}

export default App;
