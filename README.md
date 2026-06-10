# 📝 과제 2. React로 Todo 앱 만들기

과제 1에서 Vanilla JS로 구현했던 Todo 앱을 **React + Tailwind CSS** 기반으로 마이그레이션한 과제입니다.  
기존의 DOM 직접 조작 방식에서 벗어나, React의 컴포넌트 구조와 `useState`, `useEffect`를 활용한 상태 관리 방식으로 재구현했습니다.

---

## 🚀 실행 방법

### 1. 저장소를 클론합니다.

```bash
git clone https://github.com/chxisoei/kakao-assignment-1.git
cd kakao-assignment-1
```
### 2. 패키지를 설치합니다.
```bash
npm install
```
### 3. 개발 서버를 실행합니다.
```bash
npm run dev
```
### 4. 브라우저에서 접속합니다.
http://localhost:5173

##  📁 프로젝트 구조
```
kakao-assignment-1/
├── src/
│   ├── components/
│   │   ├── TodoFilter.jsx    # 전체 / 진행중 / 완료 필터 탭
│   │   ├── TodoHeader.jsx    # 선택된 날짜, 진행률, 오늘 버튼 영역
│   │   ├── TodoInput.jsx     # Todo 입력창 및 추가 버튼
│   │   ├── TodoItem.jsx      # Todo 항목 수정 / 완료 / 삭제
│   │   ├── TodoList.jsx      # Todo 목록 렌더링
│   │   └── TodoWeek.jsx      # 주간 뷰 날짜 선택 영역
│   ├── App.jsx               # 전체 상태 관리 및 주요 로직
│   ├── index.css             # 글로벌 스타일 및 Tailwind 진입점
│   └── main.jsx              # React 앱 진입점
├── index.html
├── vite.config.js
├── package.json
└── README.md
```
##  ✅ 구현 기능
#### 기본 미션
- Todo CRUD 기능 구현
  - Todo 생성
  - Todo 목록 조회
  - Todo 수정
  - Todo 완료 처리
  - Todo 삭제
- 빈 입력값 방지 및 안내 메시지 표시
- `prompt()` 대신 인라인 입력창을 활용한 수정 UI 구현
- 완료된 Todo는 취소선으로 시각적 구분
- 전체 / 진행중 / 완료 상태별 필터링
- 선택된 필터 탭 시각적 구분
- 일간 뷰 구현
  - 선택한 날짜에 해당하는 Todo만 표시
  - Todo 생성 시 현재 선택된 날짜가 자동 저장
- 로컬스토리지 연동
  - Todo 추가, 수정, 삭제, 완료 처리 시 자동 저장
  - 새로고침 후에도 기존 Todo 데이터 유지
#### 도전 미션
- 주간 뷰 구현
  - 한 주 단위의 날짜 목록 표시
  - 날짜 클릭 시 해당 날짜의 Todo 목록 표시
  - 이전 주 / 다음 주 이동 가능
  - 이전 주 / 다음 주 이동 시 선택 날짜는 유지하고 날짜 목록만 변경
  - 오늘 날짜는 보라색으로 시각적 강조
  - 선택된 날짜는 테두리로 구분
  - 각 날짜별 Todo 개수 표시
  - 주간 뷰 시작 날짜를 로컬스토리지에 저장하여 새로고침 후에도 유지

## 🛠️ 활용 스택
- React
- Vite
- Tailwind CSS v4
- @tailwindcss/vite
- Web Storage API
- localStorage
