function TodoFilter({ filter, onChangeFilter }) {
    const filters = [
      { label: "전체", value: "all" },
      { label: "진행중", value: "active" },
      { label: "완료", value: "done" },
    ];
  
    return (
    
      <div className="my-5 flex gap-2">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onChangeFilter(item.value)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              filter === item.value
                ? "bg-[#672be0] text-white"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    );
  }
  
  export default TodoFilter;