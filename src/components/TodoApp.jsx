import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import SearchBar from "./SearchBar";
import Filter from "./Filter";

function TodoApp() {

  // Список задач
  const [todos, setTodos] = useState([]);

  // Поиск
  const [search, setSearch] = useState("");

  // Фильтр
  const [filter, setFilter] = useState("all");

  // Добавление задачи
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([...todos, newTodo]);
  };

  // Удаление
  const deleteTodo = (id) => {
    setTodos(
      todos.filter(todo => todo.id !== id)
    );
  };

  // Переключение выполнения
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Редактирование
  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  // Фильтрация + поиск
  const filteredTodos = todos
    .filter(todo =>
      todo.text
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter(todo => {
      if (filter === "completed") return todo.completed;
      if (filter === "active") return !todo.completed;
      return true;
    });

  return (
    <div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Filter
        filter={filter}
        setFilter={setFilter}
      />

      <TodoInput addTodo={addTodo} />

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />

    </div>
  );
}

export default TodoApp;