import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgent" | "Medium" | "Low"

type Todo = {
  id: number;
  text: string;
  priority: Priority
}

/<-------------------APP------------------->/

function App() {

  const [input, setInput] = useState("")
  const [priority, setPriority] = useState<Priority>("Medium")

  const savedTodos = localStorage.getItem("todos")
  const initalTodos = savedTodos ? JSON.parse(savedTodos) : []
  const [todos, setTodos] = useState<Todo[]>(initalTodos)
  const [filter, setFilter] = useState<Priority | "All" >("All")

  useEffect(() => {
    localStorage.setItem("todos" , JSON.stringify(todos))
  } , [todos])

  function addTodo() {
    if (input.trim() == "") {
      return
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    }

    const newTodos = [newTodo, ...todos]
    setTodos(newTodos)
    setInput("")
    setPriority("Medium")
    console.log(newTodos)
  }

  let filteredTodos: Todo[] = []
  if (filter === "All") {
    filteredTodos = todos
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter)
  }

  const urgentCount = todos.filter((todo) => todo.priority === "Urgent").length
  const MediumCount = todos.filter((todo) => todo.priority === "Medium").length
  const LowCount = todos.filter((todo) => todo.priority === "Low").length
  const AllCount = todos.length

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)
  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set())

  function toggleSelectedTodo(id: number) {
    const newSelected = new Set(selectedTodos)
    if(newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedTodos(newSelected)
  }

  function finishSelected() {
    const newTodos = todos.filter((todo) => {
      if(selectedTodos.has(todo.id)) {
        return false
      } else {
        return true
      }
    })

    setTodos(newTodos)
    setSelectedTodos(new Set())
  }

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-3xl">
        <div className="flex gap-4 border-b border-zinc-500/20 pb-5">
          <input 
            type="text"
            className="input w-full transition-all rounded-2xl"
            placeholder="Add a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select 
          className="select w-full rounded-2xl"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option className="rounded-3xl" value="Urgent">Urgent</option>
            <option className="" value="Medium">Medium</option>
            <option className="" value="Low">Low</option>
          </select>
          <button onClick={addTodo} className="btn btn-primary rounded-2xl">Add</button>
        </div>
        <div className="space-y-2 flex-1 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-4">

            <button 
              className={`
                btn btn-soft rounded-2xl 
                ${filter === "All" ? "btn-primary" : "" }
                ${AllCount === 0 ? "btn-disabled" : "" }
                `}
              onClick={() => setFilter("All")}
            >
              All {AllCount > 0 ? `(${AllCount})` : "" }
            </button>

            <button 
              className={`
                btn btn-soft rounded-2xl 
                ${filter === "Urgent" ? "btn-error" : "" }
                ${urgentCount === 0 ? "btn-disabled" : "" }
                `}
              onClick={() => setFilter("Urgent")}
            >
              Urgent {urgentCount > 0 ? `(${urgentCount})` : "" }
            </button>

            <button 
              className={`
                btn btn-soft rounded-2xl 
                ${filter === "Medium" ? "btn-warning" : "" }
                ${MediumCount === 0 ? "btn-disabled" : "" }
                `}
              onClick={() => setFilter("Medium")}
            >
              Medium {MediumCount > 0 ? `(${MediumCount})` : "" }
            </button>

            <button 
              
              className={`
                btn btn-soft rounded-2xl 
                ${filter === "Low" ? "btn-success" : "" }
                ${LowCount === 0 ? "btn-disabled" : "" }
              `}
              onClick={() => setFilter("Low")}
            >
              Low {LowCount > 0 ? `(${LowCount})` : "" }
            </button>

            </div>

            <button
              onClick={finishSelected}
              className={`
                btn btn-success rounded-2xl
                ${selectedTodos.size === 0 ? "btn-disabled" : "" }
              `}
            >
             {selectedTodos.size > 1 ? `Finish Tasks (${selectedTodos.size})` : selectedTodos.size === 1 ? `Finish Task (${selectedTodos.size})` : "Finish Task" }
            </button>
          </div>

          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-zinc-500/20">
              {filteredTodos.map((todo) => (
                <li key={todo.id}>
                  <TodoItem 
                    todo={todo}
                    onDelete={() => deleteTodo(todo.id)}
                    isSelected={selectedTodos.has(todo.id)}
                    onToggleSelect={toggleSelectedTodo}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center flex-col p-5">
              <div>
                <Construction strokeWidth={1} className="w-40 h-40 text-primary"/>
              </div>
              <p className="text-sm">No active tasks</p>
            </div>
          )}
        </div>
      </div>
    </div>  
  )
}

export default App