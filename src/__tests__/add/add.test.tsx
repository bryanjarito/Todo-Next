import { render, screen, fireEvent } from '@testing-library/react';
import Add from '@/app/add/page';


describe("TaskList component", () => {
  it("enable button when text field has value", () => {
    const mockAddTask = jest.fn();
    render(<Add addTask={mockAddTask}/>);

    const input = screen.getByPlaceholderText("Add todo task");
    const button = screen.getByRole("button", { name: /add task/i });
    expect(button).toBeDisabled();

    fireEvent.change(input, { target: { value: "New Task" } });
    expect(button).toBeEnabled();
  });

  it("add no priority task to localStorage", () => {
    const mockAddTask = jest.fn();
    render(<Add addTask={mockAddTask}/>);

    const input = screen.getByPlaceholderText(/add todo task/i);
    fireEvent.change(input, { target: { value: "test123" } });
    expect(input).toHaveValue("test123");

    const button = screen.getByRole("button", { name: /add task/i });
    fireEvent.click(button);
    expect(mockAddTask).toHaveBeenCalledWith(expect.objectContaining(
      {
        name: "test123",
        priority: false,
        completed: false
      }
    ));
  });

  it("add priority task to localStorage", () => {
    const mockAddTask = jest.fn();
    render(<Add addTask={mockAddTask}/>);

    const input = screen.getByPlaceholderText(/add todo task/i);
    fireEvent.change(input, { target: { value: "test123" } });
    expect(input).toHaveValue("test123");

    const checkbox = screen.getByTestId('priority-checkbox');
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    const button = screen.getByRole("button", { name: /add task/i });
    fireEvent.click(button);
    expect(mockAddTask).toHaveBeenCalledWith(expect.objectContaining(
      {
        name: "test123",
        priority: true,
        completed: false
      }
    ));
  });

});
