import { Trash } from "lucide-react";

export type Priority = "Urgent" | "Medium" | "Low"

export type Todo = {
  id: number;
  text: string;
  priority: Priority
}

type Props = {
    todo: Todo
    onDelete: () => void
    isSelected: boolean
    onToggleSelect: (id: number) => void
}

const TodoItem = ({todo, onDelete, isSelected, onToggleSelect} : Props) => {
    return (
        <div className="p-3">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <input 
                    type="checkbox" 
                    className="checkbox checkbox-info"
                    checked={isSelected}
                    onChange={() => onToggleSelect(todo.id)}
                    />
                    <span className="text-md font-bold">
                        <span>{todo.text}</span>
                    </span>
                    <span
                        className={`
                            badge badge-sm badge-soft 
                            ${todo.priority === "Urgent" ? "badge-error" : ""}
                            ${todo.priority === "Medium" ? "badge-warning" : ""}
                            ${todo.priority === "Low" ? "badge-success" : ""}
                            `}
                    >
                        {todo.priority}
                    </span>
                </div>
                <button
                    onClick={onDelete} 
                    className="btn btn-error btn-soft rounded-2xl"
                >
                    <Trash className="w-4 h-4"/>
                </button>
            </div>
        </div>
    )
}

export default TodoItem;