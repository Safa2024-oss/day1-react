import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  function addTodo() {
    if (input.trim() === '') return;
    setTodos([...todos, input]);
    setInput('');
  }

  function deleteTodo(indexToRemove) {
    setTodos(todos.filter((todo, index) => index !== indexToRemove));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      addTodo();
    }
  }

  return (
    <div className="app">
      <h1>Todo List</h1>

      <div className="input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="New task"
        />
        <button onClick={addTodo} disabled={input.trim() === ''}>
          Add
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="empty-state">No tasks yet — add one above.</p>
      ) : (
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>
              <span>{todo}</span>
              <button className="delete-btn" onClick={() => deleteTodo(index)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;