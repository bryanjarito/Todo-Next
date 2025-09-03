"use client"

import { useEffect, useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import Add from '@/app/add/page';
import Completed from '@/app/completed/page';
import { Trash2 } from "lucide-react";
import { Task } from "@/types/tasks";


export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])

  type AddProps = {
    addTask: (task: Task) => void;
  };

  useEffect(() => {
    getTasks();
    // sortPriority(tasks);
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function getFromLocalStorage() {
    return localStorage.getItem('tasks');
  }

  function sortPriority(tasks: Task[]) {
    const sortedTasks = [...tasks].sort((a, b) => {
      return a.name.localeCompare(b.name);
    })
    .sort((a, b) => {
      return Number(b.priority) - Number(a.priority);
    });
    setTasks(sortedTasks);
  }

  function getTasks() {
    const data = getFromLocalStorage()
    const tasks = JSON.parse(data || '[]')

    sortPriority(tasks)

    if(data !== null) {
      setTasks(tasks)
    }
  }

  function addTask(task: Task) {
    
    if (!task.name) return;

    const allTasks = []
    const data = getFromLocalStorage()
    const newTask = JSON.stringify(task)

    if (data !== null) {
      let parseTasks = JSON.parse(data)

      if (task.name === parseTasks.find((pt: Task) => pt.name === task.name)?.name) {
        return;
      }

      task.id = parseTasks.length + 1
      allTasks.push(...parseTasks, task)
      localStorage.setItem('tasks', JSON.stringify(allTasks))
    } else {
      allTasks.push(task)
      localStorage.setItem('tasks', JSON.stringify(allTasks))
    }
    setTasks(allTasks)
    sortPriority(allTasks)
  }

  function updateTask(id: number, checked: boolean) {
    const data = getFromLocalStorage()

    if(data !== null) {
      const parseTasks = JSON.parse(data)
      parseTasks.map((task: Task) => {
        if(task.id === id) {
          task.completed = Boolean(checked)
        }
      })
      localStorage.setItem('tasks', JSON.stringify(parseTasks))
      setTasks(parseTasks) 
    }
  }

  function deleteTask(id: number) {
    const data = getFromLocalStorage()

    if(data !== null) {
      let parseTasks = JSON.parse(data)
      parseTasks = parseTasks.map((task: Task) => task).filter((task: Task) => task.id !== id)
      localStorage.setItem('tasks', JSON.stringify(parseTasks))
      setTasks(parseTasks) 
    }
  }

  return (
      <>
        <div className="sm:w-full md:w-1/3 p-10 mt-18">
          <Add addTask={addTask}/>
        </div>
        <div className="sm:w-full md:flex-1 p-10">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-center sm:text-left">
            Todo List
          </h1>
          <h3 className="text-md pt-3 font-bold text-gray-400">Total tasks: {tasks.length}</h3>
          <div className="flex gap-6 mt-8">
            <div className="flex flex-col gap-3">
              { tasks.length > 0 ? tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-1">
                  <Checkbox
                    id={task.id?.toString()}
                    className="hover:cursor-pointer"
                    checked={task.completed}
                    onCheckedChange={(checked) =>
                      updateTask(task.id!, Boolean(checked))
                  }/>
                  <Label
                    data-testid={`task-label-${task.id}`}
                    htmlFor={task.id?.toString()}
                    className={`${task.completed ? 'line-through' : ''}
                    ${task.priority ? 'text-red-500' : ''} hover:cursor-pointer mr-4`}>
                      {task.name}
                  </Label>
                  <div className="ml-auto">
                    <Button
                      aria-label="Trash"
                      variant="destructive"
                      className="h-6 w-6 hover:cursor-pointer"
                      onClick={()=>
                      deleteTask(task.id!)}><Trash2/></Button
                    >
                  </div>
                </div>
              )) : <p>No tasks added yet</p> }
            </div>
          </div>
        </div>
        <Completed tasks={tasks} />
      </>
  );
}
