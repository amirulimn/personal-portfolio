import { useState } from 'react';

import ThemeToggle from './ThemeToggle';
import useScrollSpy from '../hooks/useScrollSpy';

import { Menu, X } from 'lucide-react';

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

import {
    FaGithub,
    FaLinkedin,
} from 'react-icons/fa';


const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
];


const sectionIds = navLinks.map(
    (link) => link.href.substring(1)
);


export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const activeSection = useScrollSpy(sectionIds, 120);

    const reduceMotion = useReducedMotion();


    return (
        <header
            className="fixed top-0 left-0 w-full z-50
                       bg-page/90 backdrop-blur-xl
                       border-b border-line
                       transition-colors duration-300"
        >

            <nav
                aria-label="Main navigation"
                className="max-w-7xl mx-auto
                           px-5 sm:px-8 lg:px-12
                           h-16 md:h-20
                           flex items-center justify-between"
            >

                {/* Logo */}
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-bold
                               tracking-tight text-[color:var(--foreground)]"
                >

                    Meol<span className="text-accent">.</span>

                </a>


                {/* Desktop Navigation */}
                <div className="hidden lg:flex
                                items-center gap-5 xl:gap-8">

                    {navLinks.map((link) => {

                        const isActive =
                            activeSection === link.href.substring(1);

                        return (

                            <a
                                key={link.name}
                                href={link.href}
                                aria-current={
                                    isActive ? 'location' : undefined
                                }
                                className={`
                                    relative py-3 text-sm
                                    font-medium transition-colors
                                    duration-300

                                    ${isActive
                                        ? 'text-accent'
                                        : 'text-[color:var(--secondary)] hover:text-accent'
                                    }
                                `}
                            >

                                {link.name}

                                {/* Animated Active Underline */}
                                {isActive && (

                                    <motion.span
                                        layoutId="desktop-nav-indicator"
                                        className="absolute bottom-0
                                                   left-0 right-0
                                                   h-0.5 rounded-full
                                                   bg-accent"
                                        transition={
                                            reduceMotion
                                                ? { duration: 0 }
                                                : {
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                }
                                        }
                                    />

                                )}

                            </a>

                        );

                    })}

                </div>


                {/* Desktop Actions */}
                <div className="hidden lg:flex
                                items-center gap-4">

                    <a
                        href="https://github.com/amirulimn"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-[color:var(--foreground)]
                                   hover:text-accent
                                   transition-colors"
                    >

                        <FaGithub size={22} />

                    </a>

                    <a
                        href="https://www.linkedin.com/in/amirulimn/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-[#0A66C2] dark:text-[#70B5F9]
                                   hover:opacity-80
                                   transition-colors"
                    >

                        <FaLinkedin size={22} />

                    </a>

                    <div className="w-px h-6 bg-line" />

                    <ThemeToggle />

                </div>


                {/* Mobile Actions */}
                <div className="flex lg:hidden
                                items-center gap-3">

                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={
                            isOpen ? 'Close menu' : 'Open menu'
                        }
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        className="p-2 rounded-lg
                                   text-[color:var(--foreground)]
                                   hover:bg-surface-hover
                                   transition-colors"
                    >

                        {isOpen
                            ? <X size={24} />
                            : <Menu size={24} />
                        }

                    </button>

                </div>

            </nav>


            {/* Mobile Navigation */}
            <AnimatePresence>

                {isOpen && (

                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25
                        }}
                        className="lg:hidden overflow-hidden
                                   bg-surface border-t border-line"
                    >

                        <div className="flex flex-col gap-2 p-5">

                            {navLinks.map((link) => {

                                const isActive =
                                    activeSection === link.href.substring(1);

                                return (

                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        aria-current={
                                            isActive
                                                ? 'location'
                                                : undefined
                                        }
                                        className={`
                                            relative flex items-center
                                            px-4 py-3 rounded-lg
                                            text-sm font-medium
                                            transition-colors

                                            ${isActive
                                                ? 'bg-accent-soft text-accent'
                                                : 'text-[color:var(--secondary)] hover:text-accent hover:bg-surface-hover'
                                            }
                                        `}
                                    >

                                        {/* Mobile Active Indicator */}
                                        {isActive && (

                                            <motion.span
                                                layoutId="mobile-nav-indicator"
                                                className="absolute
                                                           left-0 top-2
                                                           bottom-2 w-1
                                                           rounded-full
                                                           bg-accent"
                                                transition={
                                                    reduceMotion
                                                        ? { duration: 0 }
                                                        : {
                                                            type: 'spring',
                                                            stiffness: 380,
                                                            damping: 30,
                                                        }
                                                }
                                            />

                                        )}

                                        {link.name}

                                    </a>

                                );

                            })}


                            {/* Mobile Social Links */}
                            <div className="flex items-center
                                            gap-5 px-4 pt-5
                                            mt-2 border-t border-line">

                                <a
                                    href="https://github.com/amirulimn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="text-[color:var(--foreground)]
                                               hover:text-accent
                                               transition-colors"
                                >

                                    <FaGithub size={22} />

                                </a>

                                <a
                                    href="https://www.linkedin.com/in/amirulimn/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="text-[#0A66C2] dark:text-[#70B5F9]
                                               hover:opacity-80
                                               transition-colors"
                                >

                                    <FaLinkedin size={22} />

                                </a>

                            </div>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </header>
    );
}