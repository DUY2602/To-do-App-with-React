const initialState = JSON.parse(localStorage.getItem("todos")) || [
  { id: 1, text: "Learn React" },
  { id: 2, text: "Learn Redux" },
];

export default function todosReducer(state = initialState, action) {
  let newState;

  switch (action.type) {
    case "todos/todoAdded":
      newState = [...state, action.payload];
      break;
    case "todos/todoDeleted":
      newState = state.filter((todo) => todo.id !== action.payload);
      break;
    default:
      return state;
  }

  localStorage.setItem("todos", JSON.stringify(newState));
  return newState;
}
