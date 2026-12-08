
import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('all');

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // Add a new task
  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  }

  // Complete or uncomplete a task
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  // Delete a task
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // Edit a task
  function editTodo(id, newText) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  }

  // Clear completed tasks
  function clearCompleted() {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }

  // Filter tasks
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className="todo-container">

        <header className="todo-header">
          <div>
            <h1>My Todo App</h1>
            <p>Organize your day, one task at a time.</p>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </header>

        <TodoForm onAdd={addTodo} />

        <div className="todo-stats">
          <span>Total: {todos.length}</span>
          <span>Active: {activeCount}</span>
          <span>Completed: {completedCount}</span>
        </div>

        <div className="filters">
          {['all', 'active', 'completed'].map((item) => (
            <button
              key={item}
              className={filter === item ? 'active-filter' : ''}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="todo-footer">
          <span>{activeCount} tasks remaining</span>

          <button
            onClick={clearCompleted}
            disabled={completedCount === 0}
          >
            Clear Completed
          </button>
        </footer>

      </div>
    </div>
  );
}

export default App;
