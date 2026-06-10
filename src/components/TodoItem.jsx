import { useState } from "react";

function TodoItem({ todo, onToggleTodo, onDeleteTodo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleSave() {
    const isSuccess = onUpdateTodo(todo.id, editText);

    if (isSuccess) {
      setIsEditing(false);
    }
  }

  function handleCancel() {
    setEditText(todo.text);
    setIsEditing(false);
  }

  return (
    <li className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
      {isEditing ? (
        <div className="flex gap-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 rounded-2xl border border-gray-200 px-3 py-2 outline-none focus:border-[#672be0]"
          />

          <button
            type="button"
            onClick={handleSave}
            className="rounded-2xl bg-[#672be0] px-3 py-2 text-sm font-bold text-white"
          >
            저장
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="rounded-2xl bg-gray-100 px-3 py-2 text-sm font-bold text-gray-500"
          >
            취소
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleTodo(todo.id)}
            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
              todo.isDone
                ? "border-[#672be0] bg-[#672be0]"
                : "border-gray-300 bg-white"
            }`}
            aria-label="완료 처리"
          >
            {todo.isDone && <span className="text-xs text-white">✓</span>}
          </button>

          <span
            className={`flex-1 text-base ${
              todo.isDone ? "text-gray-400 line-through" : "text-gray-900"
            }`}
          >
            {todo.text}
          </span>

          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="text-sm font-bold text-[#672be0]"
          >
            수정
          </button>

          <button
            type="button"
            onClick={() => onDeleteTodo(todo.id)}
            className="text-sm font-bold text-red-400"
          >
            삭제
          </button>
        </div>
      )}
    </li>
  );
}

export default TodoItem;