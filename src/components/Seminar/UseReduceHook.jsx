import React, { useReducer } from 'react'


const initialState = { count: 0 };

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 }
            break

        case "decrement":
            return { count: state.count - 1 }
            break

        case "reset":
            return { count: 0 }
            break

        default:
            return state
            break
    }
}
function UseReducerHook() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div style={{padding:"5rem", textAlign:"center"}}>
      <h2>Count: {state.count}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>Increase</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrease</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default UseReducerHook;

