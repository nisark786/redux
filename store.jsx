import { createStore, applyMiddleware, compose } from "redux";


const initialState = { count: 0 };


function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}


const increment = () => ({ type: "INCREMENT" });
const decrement = () => ({ type: "DECREMENT" });


const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action);
  const result = next(action); 
  console.log("Next State:", store.getState());
  return result;
};


const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;


const store = createStore(
  counterReducer,
  composeEnhancers(applyMiddleware(loggerMiddleware))
);

store.subscribe(() => {
  console.log("🌀 State Changed:", store.getState());
});


store.dispatch(increment()); 
store.dispatch(increment());
store.dispatch(decrement()); 

