import IconSun from '/images/icon-sun.svg'
import MoonIcon from '/images/icon-moon.svg'

export const themeConfig = {
    light: {
        name: 'light',
        layout: {
            heroClass: 'theme-light',
            backgroundColor: 'bg-purple-100',
            textColor: 'text-gray-600'
        },
        todo: {
            backgroundColor: 'bg-gray-50',
            borderColor: 'border-purple-700',
            textColor: 'text-gray-800',
        },
        icon: MoonIcon
    },

    dark: {
        name: 'dark',
        layout: {
            heroClass: 'theme-dark',
            backgroundColor: 'bg-navy-950',
            textColor: 'text-purple-700'
        },
        todo: {
            backgroundColor: 'bg-navy-900',
            borderColor: 'border-purple-700',
            textColor: 'text-purple-300',
        },
        icon: IconSun
    }
};