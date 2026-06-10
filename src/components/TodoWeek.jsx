function getDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(dateString, amount) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + amount);

  return getDateString(date);
}

function getWeekDates(weekStartDate) {
  return Array.from({ length: 7 }, (_, index) => {
    return addDays(weekStartDate, index);
  });
}

function getDayLabel(dateString) {
  const dayLabels = ["일", "월", "화", "수", "목", "금", "토"];
  const date = new Date(dateString);

  return dayLabels[date.getDay()];
}

function getDateNumber(dateString) {
  const date = new Date(dateString);

  return date.getDate();
}

function formatWeekTitle(weekStartDate) {
  const startDate = new Date(weekStartDate);
  const endDate = new Date(weekStartDate);
  endDate.setDate(startDate.getDate() + 6);

  const startMonth = startDate.getMonth() + 1;
  const startDay = startDate.getDate();
  const endMonth = endDate.getMonth() + 1;
  const endDay = endDate.getDate();

  return `${startMonth}.${startDay} - ${endMonth}.${endDay}`;
}

function TodoWeek({
  todos,
  selectedDate,
  weekStartDate,
  onSelectDate,
  onMovePrevWeek,
  onMoveNextWeek,
}) {
  const weekDates = getWeekDates(weekStartDate);
  const today = getDateString();

  return (
    <section className="mb-5 rounded-3xl bg-[#f7f4ff] p-4">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onMovePrevWeek}
          className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-gray-500 shadow-sm"
        >
          이전 주
        </button>

        <p className="text-sm font-bold text-gray-700">
          {formatWeekTitle(weekStartDate)}
        </p>

        <button
          type="button"
          onClick={onMoveNextWeek}
          className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-gray-500 shadow-sm"
        >
          다음 주
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {weekDates.map((date) => {
          const isSelected = date === selectedDate;
          const isToday = date === today;
          const todoCount = todos.filter((todo) => todo.date === date).length;

          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDate(date)}
              className={`rounded-2xl py-3 text-center transition ${
                isToday
                  ? "bg-[#672be0] text-white shadow-md"
                  : isSelected
                  ? "bg-white text-[#672be0] ring-2 ring-[#672be0]"
                  : "bg-white text-gray-500"
              }`}
            >
              <p className="text-xs font-bold">{getDayLabel(date)}</p>

              <p className="mt-1 text-sm font-bold">{getDateNumber(date)}</p>

              <p
                className={`mt-1 text-[11px] font-bold ${
                  isToday ? "text-white" : "text-gray-400"
                }`}
              >
                {todoCount}개
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default TodoWeek;