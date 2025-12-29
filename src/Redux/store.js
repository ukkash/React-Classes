// import { createStore } from "redux";
// import counterReducer from "./reducer";

import { configureStore } from "@reduxjs/toolkit";
import ReduceCounter from "./CounterSlice";
import messageReducer from "./MessageSlice";
import userReducer from "./UserSlice";

// const store = createStore(counterReducer)
// export default store


const store = configureStore({
  reducer: {
    counter: ReduceCounter,
    message: messageReducer,
    users: userReducer

  },
})

export default store

