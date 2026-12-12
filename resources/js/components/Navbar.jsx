import { useState } from 'react';
import { Menu, X, Code2, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50
                           bg-zinc-950/80 backdrop-blur-xl
                           border-b border-white/10">

            <nav className="max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12
                            h-16 md:h-20
                            flex items-center justify-between">

                {/* Logo */}
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-bold tracking-tight"
                >
                    Meol<span className="text-indigo-400">.</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6 lg:gap-8">

                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm text-zinc-400
                                       hover:text-white transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                </div>

                {/* Desktop Social Links */}
                <div className="hidden md:flex items-center gap-4">

                    <a
                        href="https://github.com/amirulimn"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-zinc-400 hover:text-white
                                hover:scale-110 transition-all duration-300"
                    >
                        <FaGithub size={22} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/amirulimn/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-zinc-400 hover:text-[#0A66C2]
                                hover:scale-110 transition-all duration-300"
                    >
                        <FaLinkedin size={22} />
                    </a>

                </div>      

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    className="md:hidden p-2 rounded-lg
                               text-zinc-300 hover:bg-white/10"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>

                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden overflow-hidden
                                   bg-zinc-950 border-t border-white/10"
                    >

                        <div className="flex flex-col gap-2 p-5">

                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="px-4 py-3 rounded-lg
                                               text-zinc-400
                                               hover:text-white
                                               hover:bg-white/5
                                               transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}

                            <div className="flex gap-5 px-4 pt-5
                                            mt-2 border-t border-white/10">

                                <a
                                    href="https://github.com/amirulimn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                >
                                    <Code2 size={22} />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/amirulimn/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    <Briefcase size={22} />
                                </a>

                            </div>

                        </div>

                    </motion.div>
                )}

            </AnimatePresence>

        </header>
    );
}