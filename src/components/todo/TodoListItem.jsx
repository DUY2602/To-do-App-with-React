import { useDispatch } from "react-redux";
import { deleteTodoAction } from "../../redux/action";
import "../../assets/style.css"

export default function TodoListItem(props) {
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(deleteTodoAction(id));
  };
  return (
    <div className="todo-item">
      <h4 className="todo-text">{props.todo.text}</h4>
      <button
        className="remove-btn"
        type="button"
        onClick={() => handleRemove(props.todo.id)}
      >
        Remove
      </button>
      <hr className="todo-divider" />
    </div>
  );
}
