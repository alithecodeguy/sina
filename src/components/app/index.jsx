// libraries
import { useEffect, useRef, useState } from "react";

// utils
import { factorial } from "../../utils";

// styles
import styles from "./styles.module.css";

const App = () => {
  // States
  const [number, setNumber] = useState(0); // number
  const [numbersList, setNumbersList] = useState([]); // {number : number , result : number}[]

  // refs
  const worker = useRef();

  const addNumberList = () => {
    const numberToAdd = +number;
    if (
      worker.current &&
      typeof numberToAdd == "number" &&
      Number.isFinite(numberToAdd)
    ) {
      const foundedCalc = numbersList.find(
        (item) => item.number === numberToAdd
      );
      if (!foundedCalc) {
        setNumbersList((prevState) => {
          return [...prevState, { number: numberToAdd, result: null }];
        }); // ok
        worker.current.postMessage(numberToAdd);
        setNumber("");
      }
    }
  };

  // set result after worker did it's job.
  const setCalc = (calculatedObj) => {
    setNumbersList((prev) => {
      const newCalc = prev.map((item) => {
        if (item.number === calculatedObj.number) {
          return { number: item.number, result: calculatedObj.result };
        }
        return item;
      });
      return newCalc;
    });
  };

  // woker initiate
  useEffect(() => {
    const myWorker = new Worker(new URL("../../worker.js", import.meta.url), {
      type: "module",
    });

    myWorker.onmessage = (event) => {
      setCalc(event.data);
    };

    worker.current = myWorker;

    return () => {
      myWorker.terminate();
    };
  }, []);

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
        {numbersList.map((calc, index) => (
          <li key={index} className={styles.listItem}>
            <strong>Result of {calc.number}! is:</strong>
            <br />
            <code>{calc.result ?? "Loading...."}</code>
            <button
              className={styles.smallButton}
              onClick={() => {
                navigator.clipboard.writeText(factorial(calc.result));
              }}
            >
              Copy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
