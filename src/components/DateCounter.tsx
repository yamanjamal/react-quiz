import { useReducer, ChangeEvent } from "react";

const initialState = { count: 0, step: 1 };

type Action =
  | { type: "inc" }
  | { type: "dec" }
  | { type: "rest" }
  | { type: "setCount"; payload: number }
  | { type: "setStep"; payload: number };

function reducer(state: { count: number; step: number }, action: Action) {
  console.log(state, action);
  switch (action.type) {
    case "dec":
      return { ...state, count: state.count - state.step };
    case "inc":
      return { ...state, count: state.count + state.step };
    case "setCount":
      return { ...state, count: action.payload };
    case "setStep":
      return { ...state, step: action.payload };
    case "rest":
      return initialState;
    default:
      throw new Error("unknow action");
  }
}

export default function DateCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { count, step } = state;
  const date = new Date("June 21, 2027");
  date.setDate(date.getDate() + count);

  const dec = () => {
    dispatch({ type: "dec" });
  };

  const inc = () => {
    dispatch({ type: "inc" });
  };

  const defineCount = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (!isNaN(value)) {
      dispatch({ type: "setCount", payload: value });
    }
  };

  const defineStep = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (!isNaN(value)) {
      dispatch({ type: "setStep", payload: value });
    }
  };

  const reset = () => {
    dispatch({ type: "rest" });
  };

  return (
    <div className="counter">
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={defineStep}
        />
        <span>{step}</span>
      </div>

      <div>
        <button onClick={dec}>-</button>
        <input value={count} onChange={defineCount} />
        <button onClick={inc}>+</button>
      </div>

      <p>{date.toDateString()}</p>

      <div>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
