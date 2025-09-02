import { useState } from "react"; // we need this to use state

function App() {
  const [count, setCount] = useState(0); // count = number, setCount = function to change it

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter Example </h1>
      <p>The current count is: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Click me to increase
      </button>
    </div>
  );
}

export default App;
