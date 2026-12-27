import { useState } from "react";
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";

const user = {
  name: "Hedy Lamarr",
  imageUrl: "https://react.dev/images/docs/scientists/yXOvdOSs.jpg",
  imageSize: 90,
};

function MyButton() {
  return <button>I'm a button</button>;
}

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

      <h2>{user.name}</h2>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={"Photo of " + user.name}
        style={{
          width: user.imageSize * 2,
          height: user.imageSize * 2,
        }}
      />

      <h2>Count: {count}</h2>
      <MyButton />

      <button onClick={increaseCount}>Increase</button>

      <button onClick={decreaseCount}>Decrease</button>
    </div>
  );
}

export default App;
