import { themeConfig } from '../context/theme'
import { ThemeContext } from '../context/ThemeContext'
import { useContext } from 'react'

const TodoHeader = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    console.log(themeConfig[theme])

    return (
        <header className="flex justify-between items-center mb-6 pt-20">
            <h1 className='text-white text-4x1 sm:text-[2.5rem] font-bold tracking-[1rem]'>TODO</h1>
            <button className='cursor-pointer' onClick={toggleTheme}>
                <img className='w-8 h-8' src={`${themeConfig[theme].icon}`} alt="Alternar tema" />
            </button>
        </header>
    )
}

export default TodoHeader