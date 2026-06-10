import { useState } from "react";

function TodoInput({ onAddTodo }) {
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    onAddTodo(inputValue);
    setInputValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
        
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="할 일을 입력하세요"
        className="flex-1 rounded-2xl border border-gray-200 px-4 py-3 text-base outline-none focus:border-[#672be0]"
      />

      <button
        type="submit"
        className="rounded-2xl bg-[#672be0] px-5 py-3 font-bold text-white"
      >
        추가
      </button>
    </form>
  );
}

export default TodoInput;