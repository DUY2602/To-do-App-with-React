import { combineReducers } from "redux";
import todosReducer from "./reducers/TodoReducer";

const rootReducer = combineReducers({
  todos: todosReducer,
});

export default rootReducer;
