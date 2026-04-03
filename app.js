const { useState, useEffect } = React;

function App() {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');
        if (saved) return JSON.parse(saved);
        return [
            { id: 1, text: "React 투두 리스트 만들기 🚀", completed: true },
            { id: 2, text: "글래스모피즘 디자인 적용하기 ✨", completed: false },
        ];
    });
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newTodo = {
            id: Date.now(),
            text: inputValue,
            completed: false
        };

        setTodos([...todos, newTodo]);
        setInputValue('');
    };

    const handleDeleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const handleToggleComplete = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    return (
        <div className="app-container">
            <h1>Todo List</h1>
            <form className="input-group" onSubmit={handleAddTodo}>
                <input 
                    type="text" 
                    placeholder="무엇을 해야 하나요?"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    id="todo-input"
                />
                <button type="submit" className="add-btn" id="add-button">추가</button>
            </form>

            <ul className="todo-list">
                {todos.length === 0 ? (
                    <li className="empty-state">할 일이 없습니다. 여유를 즐기세요!</li>
                ) : (
                    todos.map(todo => (
                        <li key={todo.id} className="todo-item" id={`todo-${todo.id}`}>
                            <span 
                                className={`todo-text ${todo.completed ? 'completed' : ''}`}
                                onClick={() => handleToggleComplete(todo.id)}
                            >
                                {todo.text}
                            </span>
                            <div className="actions">
                                <button 
                                    className="btn-action btn-complete"
                                    onClick={() => handleToggleComplete(todo.id)}
                                    title={todo.completed ? "취소" : "완료"}
                                    id={`complete-${todo.id}`}
                                >
                                    {todo.completed ? '↩️' : '✅'}
                                </button>
                                <button 
                                    className="btn-action btn-delete"
                                    onClick={() => handleDeleteTodo(todo.id)}
                                    title="삭제"
                                    id={`delete-${todo.id}`}
                                >
                                    🗑️
                                </button>
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
