import { createStore, combineReducers } from "redux";

const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
};

const userReducer = (state = { name: "Guest" }, action) => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    default:
      return state;
  }
};


const rootReducer = combineReducers({
  counter: counterReducer,
  user: userReducer
});


const store = createStore(rootReducer);

store.subscribe(() => console.log("State Updated:", store.getState()));


store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "SET_NAME", payload: "John Doe" });
store.dispatch({ type: "DECREMENT" });
