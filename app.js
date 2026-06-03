// HTML 요소를 가져옵니다.
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const messageText = document.getElementById("messageText");
const filterButtons = document.querySelectorAll(".filter-button");
const selectedDateText = document.getElementById("selectedDateText");
const previousWeekButton = document.getElementById("previousWeekButton");
const nextWeekButton = document.getElementById("nextWeekButton");
const todayButton = document.getElementById("todayButton");
const weekRangeText = document.getElementById("weekRangeText");
const weekDateList = document.getElementById("weekDateList");

// 로컬스토리지에서 사용할 key 이름입니다.
const TODO_STORAGE_KEY = "vanillaTodoItems";

// Todo 데이터를 저장할 배열입니다.
let todoItems = [];

// 현재 선택된 필터 상태를 저장합니다.
// all: 전체, active: 진행 중, completed: 완료
let currentFilter = "all";

// 현재 선택된 날짜를 저장합니다.
let currentSelectedDate = new Date();

// 각 Todo에 고유한 id를 부여하기 위한 값입니다.
let nextTodoId = 1;

// 페이지가 처음 열렸을 때 로컬스토리지 데이터를 불러옵니다.
loadTodoItemsFromLocalStorage();

// 페이지가 처음 열렸을 때 날짜와 Todo 목록을 화면에 표시합니다.
updateDateView();
renderTodoList();

// 폼 제출 시 Todo를 추가합니다.
todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  addTodo();
});

// 이전 주 버튼 클릭 시 선택된 날짜를 7일 전으로 이동합니다.
previousWeekButton.addEventListener("click", function () {
  moveSelectedWeek(-1);
});

// 다음 주 버튼 클릭 시 선택된 날짜를 7일 뒤로 이동합니다.
nextWeekButton.addEventListener("click", function () {
  moveSelectedWeek(1);
});

// 오늘 버튼 클릭 시 선택된 날짜를 오늘로 변경합니다.
todayButton.addEventListener("click", function () {
  moveToToday();
});

// 필터 버튼 클릭 시 현재 필터 상태를 변경합니다.
filterButtons.forEach(function (filterButton) {
  filterButton.addEventListener("click", function () {
    const selectedFilter = filterButton.dataset.filter;

    changeCurrentFilter(selectedFilter);
  });
});

// Todo를 추가하는 함수입니다.
function addTodo() {
  const todoText = todoInput.value.trim();

  // 입력값이 비어 있으면 안내 메시지를 표시하고 종료합니다.
  if (todoText === "") {
    showMessage("할 일을 입력해주세요.");
    return;
  }

  // 새로운 Todo 객체를 생성합니다.
  // date에는 현재 선택된 날짜를 YYYY-MM-DD 형식으로 저장합니다.
  const newTodo = {
    id: nextTodoId,
    text: todoText,
    isCompleted: false,
    date: formatDateKey(currentSelectedDate),
  };

  todoItems.push(newTodo);
  nextTodoId += 1;

  // Todo 추가 후 변경된 데이터를 로컬스토리지에 저장합니다.
  saveTodoItemsToLocalStorage();

  todoInput.value = "";
  showMessage("");

  updateDateView();
  renderTodoList();
}

// 선택된 주차를 이전 또는 다음으로 이동하는 함수입니다.
function moveSelectedWeek(weekAmount) {
  const movedDate = new Date(currentSelectedDate);

  movedDate.setDate(movedDate.getDate() + weekAmount * 7);
  currentSelectedDate = movedDate;

  showMessage("");
  updateDateView();
  renderTodoList();
}

// 오늘 날짜로 돌아오는 함수입니다.
function moveToToday() {
  currentSelectedDate = new Date();

  showMessage("");
  updateDateView();
  renderTodoList();
}

// 날짜 버튼 클릭 시 선택된 날짜를 변경하는 함수입니다.
function selectDate(date) {
  currentSelectedDate = new Date(date);

  showMessage("");
  updateDateView();
  renderTodoList();
}

// 날짜 관련 화면을 한 번에 갱신하는 함수입니다.
function updateDateView() {
  updateSelectedDateText();
  updateWeekRangeText();
  renderWeekDateList();
}

// 선택된 날짜를 화면에 표시하는 함수입니다.
function updateSelectedDateText() {
  const year = currentSelectedDate.getFullYear();
  const month = currentSelectedDate.getMonth() + 1;
  const date = currentSelectedDate.getDate();
  const dayName = getKoreanDayName(currentSelectedDate.getDay());

  selectedDateText.textContent = `${year}년 ${month}월 ${date}일 ${dayName}`;
}

// 선택된 날짜가 포함된 주의 범위를 화면에 표시하는 함수입니다.
function updateWeekRangeText() {
  const weekDates = getWeekDates(currentSelectedDate);
  const mondayDateKey = formatDateKey(weekDates[0]).replaceAll("-", ".");
  const sundayDateKey = formatDateKey(weekDates[6]).replaceAll("-", ".");

  weekRangeText.textContent = `${mondayDateKey} - ${sundayDateKey}`;
}

// 이번 주 월요일부터 일요일까지 날짜 버튼을 화면에 렌더링하는 함수입니다.
function renderWeekDateList() {
  weekDateList.innerHTML = "";

  const weekDates = getWeekDates(currentSelectedDate);
  const todayDateKey = formatDateKey(new Date());
  const selectedDateKey = formatDateKey(currentSelectedDate);

  weekDates.forEach(function (date) {
    const dateKey = formatDateKey(date);
    const todoCount = getTodoCountByDate(dateKey);

    const weekDateButton = document.createElement("button");
    weekDateButton.type = "button";
    weekDateButton.className = "week-date-button";

    // 오늘 날짜라면 today 스타일을 적용합니다.
    if (dateKey === todayDateKey) {
      weekDateButton.classList.add("today");
    }

    // 현재 선택된 날짜라면 selected 스타일을 적용합니다.
    if (dateKey === selectedDateKey) {
      weekDateButton.classList.add("selected");
    }

    weekDateButton.addEventListener("click", function () {
      selectDate(date);
    });

    const weekDayName = document.createElement("span");
    weekDayName.className = "week-day-name";
    weekDayName.textContent = getShortKoreanDayName(date.getDay());

    const weekDateNumber = document.createElement("span");
    weekDateNumber.className = "week-date-number";
    weekDateNumber.textContent = date.getDate();

    const weekTodoCount = document.createElement("span");
    weekTodoCount.className = "week-todo-count";
    weekTodoCount.textContent = `${todoCount}개`;

    weekDateButton.appendChild(weekDayName);
    weekDateButton.appendChild(weekDateNumber);
    weekDateButton.appendChild(weekTodoCount);

    weekDateList.appendChild(weekDateButton);
  });
}

// 선택된 날짜가 포함된 주의 월요일부터 일요일까지 Date 배열을 반환하는 함수입니다.
function getWeekDates(date) {
  const selectedDate = new Date(date);
  const dayIndex = selectedDate.getDay();

  // JavaScript에서 일요일은 0이므로, 월요일 시작 주간 계산을 위해 보정합니다.
  const mondayOffset = dayIndex === 0 ? -6 : 1 - dayIndex;

  const mondayDate = new Date(selectedDate);
  mondayDate.setDate(selectedDate.getDate() + mondayOffset);

  const weekDates = [];

  for (let index = 0; index < 7; index += 1) {
    const weekDate = new Date(mondayDate);
    weekDate.setDate(mondayDate.getDate() + index);
    weekDates.push(weekDate);
  }

  return weekDates;
}

// 특정 날짜에 등록된 Todo 개수를 반환하는 함수입니다.
function getTodoCountByDate(dateKey) {
  return todoItems.filter(function (todo) {
    return todo.date === dateKey;
  }).length;
}

// 요일 숫자를 한글 요일로 변환하는 함수입니다.
function getKoreanDayName(dayIndex) {
  const koreanDayNames = ["일", "월", "화", "수", "목", "금", "토"];

  return `(${koreanDayNames[dayIndex]})`;
}

// 주간 날짜 버튼에 표시할 짧은 요일 이름을 반환하는 함수입니다.
function getShortKoreanDayName(dayIndex) {
  const koreanDayNames = ["일", "월", "화", "수", "목", "금", "토"];

  return koreanDayNames[dayIndex];
}

// Date 객체를 YYYY-MM-DD 형식의 문자열로 변환하는 함수입니다.
// 이 값으로 Todo의 날짜를 비교합니다.
function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// 현재 선택된 필터를 변경하는 함수입니다.
function changeCurrentFilter(selectedFilter) {
  currentFilter = selectedFilter;

  updateActiveFilterButton();
  showMessage("");
  renderTodoList();
}

// 선택된 필터 버튼에 active 스타일을 적용하는 함수입니다.
function updateActiveFilterButton() {
  filterButtons.forEach(function (filterButton) {
    const filterType = filterButton.dataset.filter;

    if (filterType === currentFilter) {
      filterButton.classList.add("active");
    } else {
      filterButton.classList.remove("active");
    }
  });
}

// 현재 선택된 날짜와 필터 상태에 맞는 Todo만 반환하는 함수입니다.
function getFilteredTodoItems() {
  const selectedDateKey = formatDateKey(currentSelectedDate);

  // 먼저 선택된 날짜에 해당하는 Todo만 가져옵니다.
  const dateFilteredTodoItems = todoItems.filter(function (todo) {
    return todo.date === selectedDateKey;
  });

  // 그다음 상태 필터를 적용합니다.
  if (currentFilter === "active") {
    return dateFilteredTodoItems.filter(function (todo) {
      return !todo.isCompleted;
    });
  }

  if (currentFilter === "completed") {
    return dateFilteredTodoItems.filter(function (todo) {
      return todo.isCompleted;
    });
  }

  return dateFilteredTodoItems;
}

// Todo 목록을 화면에 다시 그리는 함수입니다.
function renderTodoList() {
  todoList.innerHTML = "";

  const filteredTodoItems = getFilteredTodoItems();

  // 현재 날짜와 필터에 해당하는 Todo가 없으면 안내 문구를 표시합니다.
  if (filteredTodoItems.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = getEmptyMessage();

    todoList.appendChild(emptyMessage);
    return;
  }

  filteredTodoItems.forEach(function (todo) {
    const todoItem = document.createElement("li");
    todoItem.className = "todo-item";

    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = todo.text;

    // 완료된 Todo라면 취소선 스타일을 적용합니다.
    if (todo.isCompleted) {
      todoText.classList.add("completed");
    }

    const todoActions = document.createElement("div");
    todoActions.className = "todo-actions";

    const editButton = document.createElement("button");
    editButton.className = "edit-button";
    editButton.textContent = "수정";
    editButton.addEventListener("click", function () {
      editTodo(todo.id);
    });

    const completeButton = document.createElement("button");
    completeButton.className = "complete-button";
    completeButton.textContent = todo.isCompleted ? "취소" : "완료";
    completeButton.addEventListener("click", function () {
      toggleTodoCompletion(todo.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", function () {
      deleteTodo(todo.id);
    });

    todoActions.appendChild(editButton);
    todoActions.appendChild(completeButton);
    todoActions.appendChild(deleteButton);

    todoItem.appendChild(todoText);
    todoItem.appendChild(todoActions);

    todoList.appendChild(todoItem);
  });
}

// 현재 날짜와 필터 상태에 맞는 빈 목록 안내 문구를 반환하는 함수입니다.
function getEmptyMessage() {
  if (currentFilter === "active") {
    return "선택한 날짜에 진행 중인 Todo가 없습니다.";
  }

  if (currentFilter === "completed") {
    return "선택한 날짜에 완료된 Todo가 없습니다.";
  }

  return "선택한 날짜에 등록된 Todo가 없습니다.";
}

// Todo 내용을 수정하는 함수입니다.
function editTodo(todoId) {
  const selectedTodo = todoItems.find(function (todo) {
    return todo.id === todoId;
  });

  if (!selectedTodo) {
    return;
  }

  const editedText = prompt("수정할 내용을 입력하세요.", selectedTodo.text);

  // 사용자가 취소를 누르면 수정하지 않습니다.
  if (editedText === null) {
    return;
  }

  const trimmedText = editedText.trim();

  // 수정 입력값이 비어 있으면 안내 메시지를 표시합니다.
  if (trimmedText === "") {
    showMessage("수정할 내용을 입력해주세요.");
    return;
  }

  selectedTodo.text = trimmedText;

  // Todo 수정 후 변경된 데이터를 로컬스토리지에 저장합니다.
  saveTodoItemsToLocalStorage();

  showMessage("");
  renderTodoList();
}

// Todo 완료 상태를 변경하는 함수입니다.
function toggleTodoCompletion(todoId) {
  todoItems = todoItems.map(function (todo) {
    if (todo.id === todoId) {
      return {
        ...todo,
        isCompleted: !todo.isCompleted,
      };
    }

    return todo;
  });

  // Todo 완료 상태 변경 후 변경된 데이터를 로컬스토리지에 저장합니다.
  saveTodoItemsToLocalStorage();

  showMessage("");
  updateDateView();
  renderTodoList();
}

// Todo를 삭제하는 함수입니다.
function deleteTodo(todoId) {
  todoItems = todoItems.filter(function (todo) {
    return todo.id !== todoId;
  });

  // Todo 삭제 후 변경된 데이터를 로컬스토리지에 저장합니다.
  saveTodoItemsToLocalStorage();

  showMessage("");
  updateDateView();
  renderTodoList();
}

// Todo 배열을 로컬스토리지에 저장하는 함수입니다.
function saveTodoItemsToLocalStorage() {
  const todoItemsJson = JSON.stringify(todoItems);

  localStorage.setItem(TODO_STORAGE_KEY, todoItemsJson);
}

// 로컬스토리지에서 Todo 배열을 불러오는 함수입니다.
function loadTodoItemsFromLocalStorage() {
  const savedTodoItemsJson = localStorage.getItem(TODO_STORAGE_KEY);

  // 저장된 데이터가 없으면 빈 배열 상태로 유지합니다.
  if (savedTodoItemsJson === null) {
    todoItems = [];
    nextTodoId = 1;
    return;
  }

  // JSON 문자열을 JavaScript 배열로 변환합니다.
  todoItems = JSON.parse(savedTodoItemsJson);

  // 기존 Todo id 중 가장 큰 값보다 1 큰 값을 다음 id로 사용합니다.
  updateNextTodoId();
}

// 다음 Todo id 값을 계산하는 함수입니다.
function updateNextTodoId() {
  if (todoItems.length === 0) {
    nextTodoId = 1;
    return;
  }

  const todoIds = todoItems.map(function (todo) {
    return todo.id;
  });

  const maxTodoId = Math.max(...todoIds);

  nextTodoId = maxTodoId + 1;
}

// 안내 메시지를 표시하는 함수입니다.
function showMessage(message) {
  messageText.textContent = message;
}