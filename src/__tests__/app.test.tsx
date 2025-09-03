import { render, screen, fireEvent } from '@testing-library/react';
import TodoList from '@/app/page';


describe("TaskList component", () => {
  beforeEach(() => {
    jest.spyOn(Storage.prototype, "getItem").mockImplementation((key) => {
      if (key === "tasks") {
        return JSON.stringify([
          { id: 1, name: "Task 1", completed: false, priority: false },
          { id: 2, name: "Task 2", completed: true, priority: false },
          { id: 3, name: "Task 3", completed: false, priority: true },
          { id: 4, name: "Task 4", completed: true, priority: true },
        ]);
      }
      return null;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("fetches and displays tasks from localStorage", () => {
    render(<TodoList />);

    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.getByTestId('task-label-2')).toHaveClass("line-through");
    expect(screen.getByText("Task 3")).toHaveClass("text-red-500");
    expect(screen.getByTestId('task-label-4')).toHaveClass("line-through text-red-500");
  });

  it("delete task from localStorage", () => {
    render(<TodoList />);

    const deleteButtons = screen.getAllByRole("button", { name: /trash/i });
    expect(deleteButtons.length).toBe(4);

    fireEvent.click(deleteButtons[0]);
    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
  });

});
