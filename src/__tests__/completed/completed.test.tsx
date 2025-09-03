import { render, screen, fireEvent } from '@testing-library/react';
import Completed from '@/app/completed/page';


describe("Completed component", () => {
  let mockTasks = [
    { id: 1, name: "Task 1", completed: false, priority: false },
    { id: 2, name: "Task 2", completed: true, priority: false },
    { id: 3, name: "Task 3", completed: false, priority: true },
    { id: 4, name: "Task 4", completed: true, priority: true },
  ];

  beforeEach(() => {
    jest.spyOn(Storage.prototype, "getItem").mockImplementation((key) => {
      if (key === "tasks") {
        return JSON.stringify(mockTasks);
      }
      return null;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("fetches and displays completed tasks from localStorage", () => {
    render(<Completed tasks={mockTasks} />);

    expect(screen.getByText("Task 2")).toBeInTheDocument();
    expect(screen.getByText("Task 4")).toBeInTheDocument();

    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
    expect(screen.queryByText("Task 3")).not.toBeInTheDocument();
  });

  it("update completed tasks from localStorage if task deleted", () => {
    const { rerender } = render(<Completed tasks={mockTasks} />);

    expect(screen.getByText("Task 2")).toBeInTheDocument();
    expect(screen.getByText("Task 4")).toBeInTheDocument();
    
    mockTasks = mockTasks.filter(task => task.id !== 2);

    (Storage.prototype.getItem as jest.Mock).mockImplementation((key: string) => {
      if (key === "tasks") {
        return JSON.stringify(mockTasks);
      }
      return null;
    });

    rerender(<Completed tasks={mockTasks} />);

    expect(screen.queryByText("Task 2")).not.toBeInTheDocument();
    expect(screen.getByText("Task 4")).toBeInTheDocument();
  });

});
