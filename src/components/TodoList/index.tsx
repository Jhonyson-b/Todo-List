import { useContext } from "react";
import { themeConfig } from "../context/theme"
import { ThemeContext } from "../context/ThemeContext"
import type { Todo } from "../../hooks/useTodo";
import IconCheck from '/images/icon-check.svg';

interface TodoListProps {
    todoList: Todo[];
    toggleTodoCompleted: (id: number) => void;
    setFilter: (filter: "all" | "active" | "completed") => void;
    filter: "all" | "active" | "completed";
    clearCompleted: () => void;
}

const TodoList = ({
    todoList,
    toggleTodoCompleted,
    setFilter,
    filter,
    clearCompleted,
}: TodoListProps) => {

    const { theme } = useContext(ThemeContext);

    return (
        <>
            <div className={`${themeConfig[theme].todo.backgroundColor} rounded-md`}>
                <ul>
                    {todoList.map((todo) => (
                        <li className={`${themeConfig[theme].todo.borderColor}  p-6 border-b`} key={todo.id}>

                            <div className="flex item-center gap-4">
                                <span className="w-6 h-6  rounded-full hover:bg-[linear-gradient(to_right,hsl(192,100%,67%),hsl(280,87%,65%))] hover:p-[1px]">
                                    <button
                                        onClick={() => toggleTodoCompleted(todo.id)}
                                        className={`${themeConfig[theme].todo.borderColor} ${themeConfig[theme].todo.backgroundColor} border rounded-full w-full h-full cursor-pointer ${todo.completed ? 'bg-[linear-gradient(to_right,hsl(192,100%,67%),hsl(280,87%,65%))]' : ""}`}>
                                        {todo.completed && <img
                                            className="h-2 w-2 m-auto" src={IconCheck} alt="Concluida" />}
                                    </button>
                                </span>

                                <p className={`${themeConfig[theme].todo.textColor} ${todo.completed ? 'line-through opacity-50' : ""}`}>{todo.text}</p>
                            </div>

                        </li>
                    ))}

                </ul>

                    <div className={`${themeConfig[theme].layout.textColor} text-sm flex justify-between p-4 gap-10`}>
                        <p>items total</p>

                        <div className="hidden  sm:flex gap-4">
                            <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer ${filter === "all" ? "text-blue-500" : ""}`} onClick={() => setFilter("all")}>All</button>

                            <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer ${filter === "active" ? "text-blue-500" : ""}`} onClick={() => setFilter("active")}>Active</button>

                            <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer ${filter === "completed" ? "text-blue-500" : ""}`} onClick={() => setFilter("completed")}>Completed</button>
                        </div>

                        <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer`} onClick={clearCompleted}>Clear Completed</button>
                    </div>
            </div>


                <div className={`${themeConfig[theme].todo.backgroundColor} ${themeConfig[theme].layout.textColor} flex justify-center gap-5 py-4 rounded-md mt-4 sm:hidden`}>
                    <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer ${filter === "all" ? "text-blue-500" : ""}`} onClick={() => setFilter("all")}>All</button>
                    <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer ${filter === "active" ? "text-blue-500" : ""}`} onClick={() => setFilter("active")}>Active</button>
                    <button className={`${theme === 'dark' ? "hover:text-purple-100" : "hover:text-navy-850"} cursor-pointer ${filter === "completed" ? "text-blue-500" : ""}`} onClick={() => setFilter("completed")}>Completed</button>
                </div>
        </>
    )
}

export default TodoList