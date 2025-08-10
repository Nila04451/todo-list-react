import { useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoItem from './components/TodoItem';
import TodoFooter from './components/TodoFooter';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);

  const addTodo = (text) => {
    if (text.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text,
        completed: false
      }]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, completed: !todo.completed} : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id, newText) => {
    if (newText.trim()) {
      setTodos(todos.map(todo => 
        todo.id === id ? {...todo, text: newText} : todo
      ));
    }
    setEditingId(null);
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="container">
      <h1>Todo List</h1>
      <TodoForm onAdd={addTodo} />
      <TodoFilter currentFilter={filter} onFilterChange={setFilter} />
      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
            isEditing={editingId === todo.id}
            onEdit={setEditingId}
          />
        ))}
      </ul>
      <TodoFooter 
        count={activeCount} 
        onClearCompleted={clearCompleted} 
      />
    </div>
  );
}

export default App;