import { render, screen, fireEvent } from "@testing-library/react";
import { AddTodoForm } from "../components/AddTodoForm";

describe("AddTodoForm Component", () => {
  const mockOnAdd = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders form correctly", () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);

    expect(screen.getByPlaceholderText("Що потрібно зробити?")).toBeInTheDocument();
    expect(screen.getByText("Додати")).toBeInTheDocument();
  });

  it("adds new todo when form is submitted", () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);

    const input = screen.getByPlaceholderText("Що потрібно зробити?");
    const submitButton = screen.getByText("Додати");

    fireEvent.change(input, { target: { value: "New todo item" } });
    fireEvent.click(submitButton);

    expect(mockOnAdd).toHaveBeenCalledWith("New todo item");
    expect(input).toHaveValue("");
  });

  it("does not add empty todo", () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);

    const submitButton = screen.getByText("Додати");
    fireEvent.click(submitButton);

    expect(mockOnAdd).not.toHaveBeenCalled();
  });
});
