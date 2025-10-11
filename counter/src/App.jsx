import { useSelector, useDispatch } from "react-redux";

function App() {
  // Access Redux store state
  const count = useSelector((state) => state.count);

  // Get the dispatch function
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>React + Redux Counter</h1>
      <h2>{count}</h2>
      <div>
        <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
        <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
      </div>
    </div>
  );
}

export default App;
