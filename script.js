//html 에서 id 선택자를 썼으므로 #을 써야한다. class 선택자는 .을 써야한다.
// querySelector는 선택자를 이용하여 요소를 선택하는 메서드이다.
// html에서 쓴 이름으로 여기서다 #이름으로 맞춰야한다.
const input = document.querySelector('#input');
const addBtn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
const countText = document.querySelector('#count');
const nums = [1,5,8,3];
const big = nums.filter((n) => n > 4); // 배열에서 5보다 큰 요소만 남긴다.
big.length; // 2
// 값이 바뀔 수 있는 변수를 만들때 쓴다. 
// 예를 들어 늘어나는 숫자 같은 값을 처리할때 let을 쓴다. 바꿀 수 없는 상수값을 처리할때는 const를 쓴다.
// ex) let count = 0;
// ex) const PI = 3.14;
let todos =[];

function saveTodos() {
    // localStorage는 브라우저에 데이터를 저장하는 객체이다.
    // setItem()은 데이터를 저장하는 메서드이다. 첫번째 인자는 key, 두번째 인자는 value이다.
    // JSON.stringify()는 자바스크립트 객체를 JSON 문자열로 변환하는 메서드이다.
    // JSON.parse()는 JSON 문자열을 자바스크립트 객체로 변환하는 메서드이다.
    localStorage.setItem('todos', JSON.stringify(todos));
    const saved = localStorage.getItem('todos');
    
}
function render() {
    list.innerHTML = ''; // ul 요소의 내용을 비운다.

    todos.forEach((todo, index) => { // 배열의 각 요소를 순회하며 li 요소를 생성한다.
         const li = document.createElement('li');
         li.textContent = todo.done ? `✅ ${todo.text}` : todo.text; // li 요소의 텍스트 내용을 todo.text로 설정한다.
        if (todo.done) { // todo.done이 true이면 li 요소에 done 클래스를 추가한다.
            li.classList.add('done');
        }
        const deleteBtn = document.createElement('button'); // 삭제 버튼을 생성한다.
        deleteBtn.textContent = '삭제'; // 삭제 버튼의 텍스트 내용을 '삭제'로 설정한다.
        deleteBtn.addEventListener('click', (e) => { // 삭제 버튼을 클릭하면 li 요소를 ul 요소에서 제거한다.
            todos.splice(index, 1); // index번째부터 1개 빼기
            saveTodos();
            render(); 
            e.stopPropagation(); // 이벤트 버블링을 막는다.
        });
        li.addEventListener('click', (e) => {
            todos[index].done = !todos[index].done; // 배열에서 해당 요소의 done 값을 토글한다.
            saveTodos();
            render();
        });
        li.appendChild(deleteBtn); // 삭제버튼을 li 요소에 붙인다.
        list.appendChild(li); // li 요소를 ui 요소에 붙인다.
    })
    const remaining = todos.filter((todo) => !todo.done); // todos 배열에서 done이 false인 요소의 개수를 반환한다.
countText.textContent = `할 일 개수: ${remaining.length}`;
        }
            
function addTodo() {
// trim()은 문자열의 앞뒤 공백을 제거하는 메서드이다.
    // input.value는 input 요소의 값을 읽거나 바꾸는 속성이다.
    const text = input.value.trim(); 
    if (text === '') // 빈 문자열이면 아무것도 하지 않고 return으로 함수를 종료한다.
        return;
    
    todos.push({ text: text, done: false }); // 배열에 새로운 todo 객체를 추가한다.
    saveTodos();
    render();
    input.value= ''; // 입력창 비우기 안비우면 계속 입력값이 남아있어서 다음 입력시 지워지지 않는다.
}
addBtn.addEventListener('click', addTodo);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') { // Enter 키를 눌렀을 때만 addTodo 함수를 호출한다.
        addTodo();
    }
});
const saved = localStorage.getItem('todos');
if (saved) {
        todos = JSON.parse(saved);
    }
    render();
// 정리
// 1. 예전 덩어리 삭제 
// 파일 맨 아래에 있는 addBtn.addEventListener('click', () => 을 삭제)
// 위쪽의 addBtn.addEventListener('click', addTodo); 한줄 남기기
// 2. saveTodos() 줄이기
// localStorage.setItem(..) 한 줄만 남기기
// 그 아래 const saved = ... If (saved) {...}, render(); 삭제
// 3. 맨 아래에 불러오기 붙이기(이벤트 연결 코드 다음 줄)
// const saved = localStorage.getItem('todos');
// if (saved) {
//     todos = JSON.parse(saved);
// }
// render();
