import { Label } from "@/components/ui/label"
import { Task } from "@/types/tasks";

type HomeProps = {
  tasks: Task[]; // ✅ 'tasks' is a prop of type array
};

export default function Home({tasks}: HomeProps) {
  return (
      <>
        <div className="sm:w-full md:flex-1 p-10">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-center sm:text-left">
            Completed
          </h1>
          <h3 className="text-md pt-3 font-bold text-gray-400">Completed tasks: {tasks.filter(task => task.completed).length}</h3>
          <div className="flex gap-6 mt-8">
            <div className="flex flex-col gap-3">
              { tasks.filter(task => task.completed).length > 0 ? tasks.filter(task => task.completed).map((task) => (
                <div key={task.id} className="flex items-center gap-1">
                  <ul className="list-disc pl-5">
                    <li>
                      <Label htmlFor={task.id?.toString()} className={`${task.priority ? 'text-red-500' : ''}`}>{task.name}</Label>
                    </li>
                  </ul>
                </div>
              )) : <p>No completed tasks yet</p> }
            </div>
          </div>
        </div>
      </>
  );
}
