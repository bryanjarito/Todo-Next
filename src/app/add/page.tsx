"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Task = {
  name: string;
  priority: boolean;
  completed: boolean;
};

type AddProps = {
  addTask: (task: Task) => void;
};

export default function Add({ addTask }: AddProps) {
  const [task, setTask] = useState<Task>({
    name: '',
    priority: false,
    completed: false,
  });

  function newTodo () {
    addTask(task);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Input type="text" placeholder="Add todo task" onChange={(e) => setTask({...task, name: e.target.value})}/>
      </div>
      <div className="flex items-center gap-1">
        <Checkbox
        id="priority"
        data-testid="priority-checkbox"
        checked={task.priority}
        onCheckedChange={(checked) =>
          setTask({ ...task, priority: Boolean(checked) })
        }/>
        <Label htmlFor="priority">Priority</Label>
      </div>
      <div className="flex items-center gap-1">
        <Button
          aria-label="Add Task"
          onClick={() => newTodo()}
          disabled={task.name === ''}>
            Add Task
          </Button>
      </div>
    </div>
  )
}