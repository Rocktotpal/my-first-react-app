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
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
  }
  return <button onClick={handleClick}>Clicked {count} times</button>;
}

function AdminPanel() {
  return <h3>Hey I'm the Admin 😁</h3>;
}

function LoginForm() {
  return <h3>Please login to get statrted</h3>;
}

// let content;
const isLoggedIn = true;
// if (isLoggedIn) {
//   content = <AdminPanel />;
// } else {
//   content = <LoginForm />;
// }

const products = [
  { title: "Cabbage", isFruit: false, id: 1 },
  { title: "Garlic", isFruit: false, id: 2 },
  { title: "Apple", isFruit: true, id: 3 },
];

function SharedDataButton({ count, onClick }) {
  return <button onClick={onClick}>Cliked {count} times</button>;
}

function App() {
  const [count, setCount] = useState(0);
  const [countOnClick, setCountOnClick] = useState(0);

  function handleClick() {
    setCountOnClick(countOnClick + 1);
  }

  function increaseCount() {
    setCount(count + 1);
  }

  function decreaseCount() {
    setCount(count - 1);
  }

  const listItems = products.map((product) => (
    <li
      key={product.id}
      style={{
        color: product.isFruit ? "magenta" : "darkgreen",
      }}
    >
      {product.title}
    </li>
  ));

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

      <MyButton />
      <div>
        {/* <h3>{content}</h3> */}
        {isLoggedIn ? <AdminPanel /> : <LoginForm />}
      </div>

      <ul>{listItems}</ul>

      <h3>Counters that upgrade together</h3>
      <SharedDataButton count={countOnClick} onClick={handleClick} />
      <SharedDataButton count={countOnClick} onClick={handleClick} />
    </div>
  );
}

export default App;
