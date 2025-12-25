import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import type { Todo } from "../types/todo";
import { TodoItem } from "../components/TodoItem";

describe("TodoItem Component", () => {
  const mockTodo: Todo = {
    id: "1",
    text: "Test todo",
    completed: false,
    createdAt: new Date(),
  };

  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnEdit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders todo text correctly", () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
    );

    expect(screen.getByText("Test todo")).toBeInTheDocument();
  });

  it("calls onToggle when checkbox is clicked", () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
    );

    const checkbox = screen.getByRole("button", { name: /toggle/i });
    fireEvent.click(checkbox);
    expect(mockOnToggle).toHaveBeenCalledWith("1");
  });

  it("calls onDelete when delete button is clicked", () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
    );

    const deleteButton = screen.getByTitle(/видалити/i);
    fireEvent.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith("1");
  });

  it("enters edit mode on double click", () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
    );

    const todoText = screen.getByText("Test todo");
    fireEvent.doubleClick(todoText);

    expect(screen.getByDisplayValue("Test todo")).toBeInTheDocument();
  });
});
