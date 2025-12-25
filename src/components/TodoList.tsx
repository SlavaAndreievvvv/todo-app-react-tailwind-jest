import type { FilterType, Todo } from "../types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export const TodoList = ({ todos, filter, onToggle, onDelete, onEdit }: TodoListProps) => {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        {filter === "all" && "Немає завдань. Додайте перше!"}
        {filter === "active" && "Немає активних завдань"}
        {filter === "completed" && "Немає виконаних завдань"}
      </div>
    );
  }

  return (
    <div className="mt-6">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};
