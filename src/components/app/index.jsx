import { useState } from "react";
import { factorial } from "../../utils";
import styles from "./styles.module.css";

const App = () => {
  // States
  const [number, setNumber] = useState(0); // ok
  const [numbersList, setNumbersList] = useState([]); // ok

  // Callbacks
  const addNumberList = () => {
    // no need for callback for this task
    const numberToAdd = +number;
    if (typeof numberToAdd == "number" && Number.isFinite(numberToAdd)) {
      // extra safety
      setNumbersList((prevState) => [...prevState, numberToAdd]); // ok
      setNumber("");
    }
  };

  return (
    <div>
      <h2 className={styles.appTitle}>Factorial!</h2>
      <br />
      <label htmlFor="number">Enter a number from 0 to 9999</label>
      <input
        className={styles.numberInput}
        type="number"
        name="number"
        value={number}
        onChange={(event) => {
          const x = event.target.value.slice(0, 4);
          setNumber(x);
        }}
      />
      <br />
      <button onClick={addNumberList}>Add For Calculation</button>
      <hr />
      <h2>Output</h2>
      <ul>
        {numbersList.map(
          (
            num,
            index // key should be unique. we can use index or generate unique key using num and sth like time
          ) => (
            <li key={index} className={styles.listItem}>
              <strong>Result of {num}! is:</strong>
              <br />
              <code>{factorial(num).slice(0, 200)}...</code>
              <button
                className={styles.smallButton}
                onClick={() => {
                  navigator.clipboard.writeText(factorial(num));
                }}
              >
                Copy
              </button>
            </li>
          )
        )}
      </ul>
    </div>
  );
};

export default App;
