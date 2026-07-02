import { useContext, type SubmitEvent } from "react"
import { themeConfig } from "../context/theme"
import { ThemeContext } from "../context/ThemeContext"

interface TodoInputProps {
    addTodo: (event: SubmitEvent<HTMLFormElement>) => void;
}

const TodoForm = ({addTodo}: TodoInputProps) => {
    const { theme } = useContext(ThemeContext);

    return (
        <form className="relative mb-10" onSubmit={addTodo}>
            <span className={`${themeConfig[theme].todo.borderColor} absolute w-6 h-6 border top-1/2 transform -translate-y-1/2 rounded-full left-6`} ></span>

            <input className={`${themeConfig[theme].todo.backgroundColor} w-full ${themeConfig[theme].todo.textColor} rounded-md py-6 pl-16 outline-none text-lg`} type="text" placeholder="Create a new Todo..." name="todo" />
        </form>
    )
}

export default TodoForm