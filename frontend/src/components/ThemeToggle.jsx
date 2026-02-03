import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../ThemeContext'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-all group"
            style={{
                border: `1px solid var(--border-secondary)`,
                background: 'transparent'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-primary)'
                e.currentTarget.style.background = 'var(--bg-secondary)'
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-secondary)'
                e.currentTarget.style.background = 'transparent'
            }}
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
            {theme === 'dark' ? (
                <Sun style={{ color: 'var(--text-tertiary)' }} className="group-hover:text-white transition-colors" size={20} strokeWidth={1.5} />
            ) : (
                <Moon style={{ color: 'var(--text-tertiary)' }} className="group-hover:text-black transition-colors" size={20} strokeWidth={1.5} />
            )}
        </button>
    )
}
