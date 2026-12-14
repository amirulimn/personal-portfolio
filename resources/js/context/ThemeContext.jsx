import {
    createContext,
    useContext,
    useState,
    useEffect,
} from 'react';

const ThemeContext = createContext(null);

const STORAGE_KEY = 'portfolio-theme';


function getInitialTheme() {

    try {

        const savedTheme = localStorage.getItem(STORAGE_KEY);

        if (savedTheme === 'light' || savedTheme === 'dark') {
            return savedTheme;
        }

    } catch {
        // Storage may be unavailable.
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}


export function ThemeProvider({ children }) {

    const [theme, setTheme] = useState(getInitialTheme);


    useEffect(() => {

        const root = document.documentElement;

        root.classList.toggle('dark', theme === 'dark');

        root.dataset.theme = theme;

        root.style.colorScheme = theme;

    }, [theme]);


    // Follow system preferences until the visitor
    // manually selects a theme.
    useEffect(() => {

        const mediaQuery = window.matchMedia(
            '(prefers-color-scheme: dark)'
        );

        const handleSystemChange = (event) => {

            try {

                if (localStorage.getItem(STORAGE_KEY)) {
                    return;
                }

            } catch {
                // Continue using system preferences.
            }

            setTheme(event.matches ? 'dark' : 'light');

        };

        mediaQuery.addEventListener('change', handleSystemChange);

        return () => {
            mediaQuery.removeEventListener(
                'change',
                handleSystemChange
            );
        };

    }, []);


    const toggleTheme = () => {

        const nextTheme = theme === 'dark'
            ? 'light'
            : 'dark';

        try {

            localStorage.setItem(STORAGE_KEY, nextTheme);

        } catch {
            // Theme switching still works without storage.
        }

        setTheme(nextTheme);

    };


    return (
        <ThemeContext.Provider
            value={{
                theme,
                toggleTheme,
                isDark: theme === 'dark',
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}


export function useTheme() {

    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            'useTheme must be used inside ThemeProvider'
        );
    }

    return context;
}