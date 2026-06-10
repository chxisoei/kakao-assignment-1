import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleTodo, onDeleteTodo, onUpdateTodo }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-gray-300 py-10 text-center text-gray-400">
        등록된 할 일이 없습니다.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          onUpdateTodo={onUpdateTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;