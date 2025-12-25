import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { AddTodoForm } from "./components/AddTodoForm";
import { TodoList } from "./components/TodoList";
import { TodoStats } from "./components/TodoStats";
import type { FilterType, Todo } from "./types/todo";

export const App = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo)));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filters: FilterType[] = ["all", "active", "completed"];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Todo App</h1>
          <p className="text-gray-600">Організуйте свої завдання ефективно</p>
        </header>

        <main className="bg-white rounded-xl shadow-lg p-6">
          <AddTodoForm onAdd={addTodo} />

          <TodoStats todos={todos} />

          <div className="flex justify-between items-center mb-4">
            <div className="flex space-x-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg capitalize ${
                    filter === f
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {f === "all" && "Всі"}
                  {f === "active" && "Активні"}
                  {f === "completed" && "Виконані"}
                </button>
              ))}
            </div>

            <button
              onClick={clearCompleted}
              disabled={!todos.some((t) => t.completed)}
              className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Trash2 size={18} />
              <span>Очистити виконані</span>
            </button>
          </div>

          <TodoList
            todos={todos}
            filter={filter}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </main>

        <footer className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Виконано завдань: {todos.filter((t) => t.completed).length} з {todos.length}
          </p>
        </footer>
      </div>
    </div>
  );
};
