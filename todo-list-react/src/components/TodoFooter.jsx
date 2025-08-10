const TodoFooter = ({ count, onClearCompleted }) => {
  return (
    <div className="footer">
      <span>{count} {count === 1 ? 'item' : 'items'} left</span>
      <button className="clear-btn" onClick={onClearCompleted}>
        Clear Completed
      </button>
    </div>
  );
};

export default TodoFooter;