import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

import { Sun, Moon } from 'lucide-react';

import { useTheme } from '../context/ThemeContext';


export default function ThemeToggle() {

    const { theme, toggleTheme } = useTheme();

    const reduceMotion = useReducedMotion();

    const isDark = theme === 'dark';

    const label = isDark
        ? 'Switch to light mode'
        : 'Switch to dark mode';


    return (
        <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={label}
            title={label}
            whileHover={reduceMotion ? undefined : {
                scale: 1.08
            }}
            whileTap={reduceMotion ? undefined : {
                scale: 0.9
            }}
            className="
                relative w-10 h-10 sm:w-11 sm:h-11
                flex items-center justify-center
                rounded-xl overflow-hidden
                bg-surface border border-line
                hover:bg-accent-soft
                hover:border-accent/50
                focus-visible:outline-2
                focus-visible:outline-accent
                focus-visible:outline-offset-2
                transition-colors duration-300
                shrink-0
            "
        >

            <AnimatePresence mode="wait" initial={false}>

                <motion.span
                    key={theme}
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        rotate: -90,
                        scale: 0.5,
                    }}
                    animate={{
                        opacity: 1,
                        rotate: 0,
                        scale: 1,
                    }}
                    exit={reduceMotion ? {
                        opacity: 0,
                    } : {
                        opacity: 0,
                        rotate: 90,
                        scale: 0.5,
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.2,
                    }}
                    className="flex items-center justify-center"
                    aria-hidden="true"
                >

                    {isDark ? (

                        <Sun
                            size={21}
                            className="text-amber-400"
                        />

                    ) : (

                        <Moon
                            size={21}
                            className="text-accent"
                        />

                    )}

                </motion.span>

            </AnimatePresence>

        </motion.button>
    );
}