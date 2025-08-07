import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv1 } from "uuid";
import { addTodoAction } from "../../redux/action";
import "../../assets/style.css"

export default function NewTodo() {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleInputChange = (e) => {
    setText(e.target.value);
    setError("");
  };

  const handleSubmit = () => {
    if (!text.trim()) {
      setError("Please enter a task before adding!");
      return;
    }

    dispatch(
      addTodoAction({
        id: uuidv1(),
        text: text,
      })
    );
    setText("");
  };

  return (
    <div className="new-todo-container">
      <div className="todo-input-container">
        <div style={{ flexGrow: 1 }}>
          <input
            type="text"
            placeholder="Enter a new task..."
            className={`todo-input ${error ? "invalid" : ""}`}
            onChange={handleInputChange}
            value={text}
          />
          {error && <div className="error-message">{error}</div>}
        </div>
        <button type="button" className="add-btn" onClick={handleSubmit}>
          Add Task
        </button>
      </div>
      <hr className="divider" />
    </div>
  );
}
