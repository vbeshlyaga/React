import TodoApp from "./components/TodoApp";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>To-Do приложение</h1>
      <p className="author">created by: Valentin Beshleaga</p>
      <TodoApp />
    </div>
  );
}

export default App;