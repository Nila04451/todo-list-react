import { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate, isEditing, onEdit }) => {
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    onUpdate(todo.id, editText);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      onEdit(null);
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input 
        type="checkbox" 
        checked={todo.completed} 
        onChange={() => onToggle(todo.id)} 
      />
      
      {isEditing ? (
        <>
          <input
            type="text"
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <div className="action-buttons">
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <div className="action-buttons">
            <button className="edit-btn" onClick={() => onEdit(todo.id)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete(todo.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;