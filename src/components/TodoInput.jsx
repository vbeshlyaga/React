import { useState } from "react";

function TodoInput({ addTodo }) {

  const [text, setText] = useState("");

  const handleAdd = () => {

    if (text.trim() === "") return;

    addTodo(text);

    setText("");
  };

  return (
    <div>

      <input
        type="text"
        placeholder="Введите задачу"
        value={text}

        onChange={(e) =>
          setText(e.target.value)
        }
      />

      <button onClick={handleAdd}>
        Добавить
      </button>

    </div>
  );
}

export default TodoInput;