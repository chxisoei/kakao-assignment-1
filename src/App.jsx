import { useEffect, useMemo, useState } from "react";
import TodoHeader from "./components/TodoHeader";
import TodoInput from "./components/TodoInput";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";
import TodoWeek from "./components/TodoWeek";

const TODO_STORAGE_KEY = "todo-react-list";
const WEEK_STORAGE_KEY = "todo-react-week-start-date";

function getDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getTodayString() {
  return getDateString(new Date());
}

function getWeekStartDate(dateString) {
  const date = new Date(dateString);
  const day = date.getDay();

  const sunday = new Date(date);
  sunday.setDate(date.getDate() - day);

  return getDateString(sunday);
}

function addDays(dateString, amount) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + amount);

  return getDateString(date);
}

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem(TODO_STORAGE_KEY);

    if (!savedTodos) {
      return [];
    }

    return JSON.parse(savedTodos);
  });

  const [selectedDate, setSelectedDate] = useState(getTodayString());

  const [weekStartDate, setWeekStartDate] = useState(() => {
    const savedWeekStartDate = localStorage.getItem(WEEK_STORAGE_KEY);

    if (savedWeekStartDate) {
      return savedWeekStartDate;
    }

    return getWeekStartDate(getTodayString());
  });

  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");

  // todos가 바뀔 때마다 localStorage에 자동 저장
  useEffect(() => {
    localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // 주간 뷰의 시작 날짜도 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(WEEK_STORAGE_KEY, weekStartDate);
  }, [weekStartDate]);

  function handleSelectDate(dateString) {
    setSelectedDate(dateString);
  }

  function handleMoveToday() {
    const today = getTodayString();

    setSelectedDate(today);
    setWeekStartDate(getWeekStartDate(today));
  }

  function handleMovePrevWeek() {
    setWeekStartDate(addDays(weekStartDate, -7));
  }

  function handleMoveNextWeek() {
    setWeekStartDate(addDays(weekStartDate, 7));
  }

  function handleAddTodo(text) {
    if (text.trim() === "") {
      setMessage("할 일을 입력해주세요.");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      isDone: false,
      date: selectedDate,
    };

    setTodos([newTodo, ...todos]);
    setMessage("");
  }

  function handleToggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  }

  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleUpdateTodo(id, newText) {
    if (newText.trim() === "") {
      setMessage("수정할 내용을 입력해주세요.");
      return false;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );

    setMessage("");
    return true;
  }

  const selectedDateTodos = useMemo(() => {
    return todos.filter((todo) => todo.date === selectedDate);
  }, [todos, selectedDate]);

  const filteredTodos = useMemo(() => {
    if (filter === "active") {
      return selectedDateTodos.filter((todo) => !todo.isDone);
    }

    if (filter === "done") {
      return selectedDateTodos.filter((todo) => todo.isDone);
    }

    return selectedDateTodos;
  }, [selectedDateTodos, filter]);

  const totalCount = selectedDateTodos.length;
  const doneCount = selectedDateTodos.filter((todo) => todo.isDone).length;

  return (
    <main className="min-h-screen bg-[#f7f4ff] px-5 py-8 text-gray-900">
      <section className="mx-auto max-w-xl rounded-[32px] bg-white p-6 shadow-xl">
        <TodoHeader
          selectedDate={selectedDate}
          totalCount={totalCount}
          doneCount={doneCount}
          onMoveToday={handleMoveToday}
        />

        <TodoWeek
          todos={todos}
          selectedDate={selectedDate}
          weekStartDate={weekStartDate}
          onSelectDate={handleSelectDate}
          onMovePrevWeek={handleMovePrevWeek}
          onMoveNextWeek={handleMoveNextWeek}
        />

        <TodoInput onAddTodo={handleAddTodo} />

        {message && (
          <p className="mt-3 rounded-2xl bg-purple-50 px-4 py-3 text-sm font-semibold text-[#672be0]">
            {message}
          </p>
        )}

        <TodoFilter filter={filter} onChangeFilter={setFilter} />

        <TodoList
          todos={filteredTodos}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
          onUpdateTodo={handleUpdateTodo}
        />
      </section>
    </main>
  );
}

export default App;