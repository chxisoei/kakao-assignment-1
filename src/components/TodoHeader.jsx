function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
  
    return `${year}. ${month}. ${day}.`;
  }
  
  function TodoHeader({ selectedDate, totalCount, doneCount, onMoveToday }) {
    const progress = totalCount === 0 ? 0 : (doneCount / totalCount) * 100;
  
    return (
      <header className="mb-6">
        <p className="mb-2 text-sm font-bold tracking-widest text-[#672be0]">
          MY TODO
        </p>
  
        <h1 className="text-2xl font-bold text-gray-900">오늘의 할 일</h1>
  
  
        
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xl font-medium text-gray-900">
            {formatDate(selectedDate)}
          </p>
  
          <button
            type="button"
            onClick={onMoveToday}
            className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-[#672be0]"
          >
            오늘
          </button>
        </div>
        <div className="mt-4 rounded-3xl bg-[#f7f4ff] p-4">
          <p className="text-sm font-medium text-gray-600">
            전체{" "}
            <span className="font-bold text-[#672be0]">{totalCount}</span>개 중
            완료 <span className="font-bold text-[#672be0]">{doneCount}</span>개
          </p>
  
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-[#672be0]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>
    );
  }
  
  export default TodoHeader;