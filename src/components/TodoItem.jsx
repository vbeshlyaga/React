import { useState } from "react";

function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo
}) {

  const [isEditing, setIsEditing] =
    useState(false);

  const [newText, setNewText] =
    useState(todo.text);

  const handleSave = () => {

    editTodo(todo.id, newText);

    setIsEditing(false);
  };

  return (

    <li>

      <input
        type="checkbox"

        checked={todo.completed}

        onChange={() =>
          toggleTodo(todo.id)
        }
      />

      {isEditing ? (

        <input
          value={newText}

          onChange={(e) =>
            setNewText(e.target.value)
          }
        />

      ) : (

        <span
          className={
            "todo-text " +
            (todo.completed
              ? "completed"
              : "")
          }
        >
          {todo.text}
        </span>

      )}

      {isEditing ? (

        <button
          onClick={handleSave}
        >
          Save
        </button>

      ) : (

        <button
          className="secondary"

          onClick={() =>
            setIsEditing(true)
          }
        >
          Edit
        </button>

      )}

      <button
        className="secondary"

        onClick={() =>
          deleteTodo(todo.id)
        }
      >
        Delete
      </button>

    </li>

  );
}

export default TodoItem;