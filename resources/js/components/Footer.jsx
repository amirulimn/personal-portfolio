import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

import {
    ArrowUp,
    ArrowUpRight,
    Mail,
    MapPin,
    Heart,
} from 'lucide-react';

import {
    FaGithub,
    FaLinkedin,
    FaLaravel,
    FaReact,
} from 'react-icons/fa';

import {
    SiTailwindcss,
    SiVite,
} from 'react-icons/si';


const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
];


const socialLinks = [
    {
        name: 'GitHub',
        icon: FaGithub,
        href: 'https://github.com/amirulimn',
        color: '#FFFFFF',
        lightColor: '#18181B',
    },
    {
        name: 'LinkedIn',
        icon: FaLinkedin,
        href: 'https://www.linkedin.com/in/amirulimn/',
        color: '#70B5F9',
        lightColor: '#0A66C2',
    },
    {
        name: 'Email',
        icon: Mail,
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=amiruliman7474@gmail.com',
        color: '#818CF8',
        lightColor: '#4F46E5',
    },
];


const technologies = [
    {
        name: 'Laravel',
        icon: FaLaravel,
        color: '#FF2D20',
    },
    {
        name: 'React',
        icon: FaReact,
        color: '#61DAFB',
    },
    {
        name: 'Tailwind CSS',
        icon: SiTailwindcss,
        color: '#06B6D4',
    },
    {
        name: 'Vite',
        icon: SiVite,
        color: '#A78BFA',
    },
];


export default function Footer() {

    const { isDark } = useTheme();

    const [showScrollTop, setShowScrollTop] = useState(false);

    const reduceMotion = useReducedMotion();

    const currentYear = new Date().getFullYear();


    // Show back-to-top button after scrolling
    useEffect(() => {

        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };

        handleScroll();

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );

        return () => {
            window.removeEventListener(
                'scroll',
                handleScroll
            );
        };

    }, []);


    // Scroll back to top
    const scrollToTop = () => {

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'instant' : 'smooth',
        });

    };


    return (
        <>
            <footer
                className="relative border-t border-line
                           bg-surface-alt overflow-hidden"
            >

                {/* Decorative Background Glow */}
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0
                               w-72 h-72 rounded-full
                               bg-indigo-600/5
                               blur-[100px]
                               pointer-events-none"
                />


                <div className="relative max-w-7xl mx-auto
                                px-5 sm:px-8 lg:px-12
                                pt-12 sm:pt-16">


                    {/* Main Footer Content */}
                    <div className="grid grid-cols-1
                                    sm:grid-cols-2
                                    lg:grid-cols-4
                                    gap-10 lg:gap-12
                                    pb-12">


                        {/* Personal Branding */}
                        <div className="sm:col-span-2">

                            <a
                                href="#home"
                                className="inline-block
                                           text-3xl font-bold
                                           tracking-tight mb-4 text-[color:var(--foreground)]"
                            >

                                Meol
                                <span className="text-accent">
                                    .
                                </span>

                            </a>

                            <h3 className="text-sm font-medium
                                           text-[color:var(--foreground)] mb-3">

                                Computer Science (Artificial Intelligence) Graduate

                            </h3>

                            <p className="text-[color:var(--muted)] text-sm
                                          leading-relaxed
                                          max-w-sm mb-5">

                                Passionate about artificial intelligence,
                                software development and data analytics.
                                Turning ideas into intelligent and
                                meaningful digital solutions.

                            </p>


                            {/* Location */}
                            <div className="flex items-center gap-2
                                            text-[color:var(--muted)] text-sm mb-5">

                                <MapPin
                                    size={16}
                                    className="text-accent"
                                />

                                Seri Kembangan, Selangor

                            </div>


                            {/* Availability Indicator */}
                            <div className="inline-flex items-center
                                            gap-2.5 px-3 py-2
                                            rounded-full
                                            bg-emerald-500/5
                                            border border-emerald-500/20
                                            mb-6">

                                <span className="relative flex
                                                 h-2 w-2">

                                    <span className="animate-ping
                                                     absolute inline-flex
                                                     h-full w-full
                                                     rounded-full
                                                     bg-emerald-600 dark:bg-emerald-400
                                                     opacity-75" />

                                    <span className="relative inline-flex
                                                     rounded-full
                                                     h-2 w-2
                                                     bg-emerald-600 dark:bg-emerald-400" />

                                </span>

                                <span className="text-xs
                                                 text-emerald-700 dark:text-emerald-400">

                                    Available for opportunities

                                </span>

                            </div>


                            {/* Social Links */}
                            <div className="flex items-center gap-3">

                                {socialLinks.map((social) => {

                                    const Icon = social.icon;

                                    const isEmail =
                                        social.href.startsWith('mailto:');

                                    return (

                                        <motion.a
                                            key={social.name}
                                            href={social.href}
                                            target={isEmail
                                                ? undefined
                                                : '_blank'}
                                            rel={isEmail
                                                ? undefined
                                                : 'noopener noreferrer'}
                                            aria-label={social.name}
                                            title={social.name}
                                            whileHover={reduceMotion
                                                ? undefined
                                                : {
                                                    y: -4,
                                                    scale: 1.05
                                                }}
                                            whileTap={reduceMotion
                                                ? undefined
                                                : { scale: 0.95 }}
                                            className="w-11 h-11
                                                       flex items-center
                                                       justify-center
                                                       rounded-xl
                                                       bg-surface
                                                       border border-line
                                                       hover:bg-surface-hover
                                                       hover:border-accent/40
                                                       transition-colors"
                                        >

                                            <Icon
                                                size={20}
                                                style={{
                                                    color: isDark ? social.color : social.lightColor
                                                }}
                                            />

                                        </motion.a>

                                    );

                                })}

                            </div>

                        </div>


                        {/* Quick Navigation */}
                        <div>

                            <h3 className="text-xs font-semibold
                                           uppercase tracking-widest
                                           text-[color:var(--muted)] mb-6">

                                Quick Links

                            </h3>

                            <nav
                                aria-label="Footer navigation"
                                className="grid grid-cols-2
                                           sm:grid-cols-1
                                           gap-4"
                            >

                                {quickLinks.map((link) => (

                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="group inline-flex
                                                   items-center gap-2
                                                   text-sm text-[color:var(--secondary)]
                                                   hover:text-accent
                                                   transition-colors"
                                    >

                                        {link.name}

                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0
                                                       -translate-x-1
                                                       group-hover:opacity-100
                                                       group-hover:translate-x-0
                                                       transition-all"
                                        />

                                    </a>

                                ))}

                            </nav>

                        </div>

                    </div>


                    {/* Bottom Footer */}
                    <div className="border-t border-line
                                    py-6
                                    flex flex-col
                                    sm:flex-row
                                    items-center
                                    justify-between
                                    gap-4">

                        <p className="text-xs sm:text-sm
                                      text-[color:var(--muted)]
                                      text-center sm:text-left">

                            © {currentYear} Amirul Iman.
                            All rights reserved.

                        </p>

                        <p className="flex items-center
                                      justify-center gap-1.5
                                      flex-wrap
                                      text-xs sm:text-sm
                                      text-[color:var(--muted)]">

                            Designed & developed by

                            <span className="text-[color:var(--foreground)]
                                             font-medium">

                                Amirul Iman

                            </span>

                        </p>

                    </div>

                </div>

            </footer>


            {/* Floating Back-to-Top Button */}
            <AnimatePresence>

                {showScrollTop && (

                    <motion.button
                        type="button"
                        initial={reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 20,
                                scale: 0.8
                            }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1
                        }}
                        exit={reduceMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                y: 20,
                                scale: 0.8
                            }}
                        whileHover={reduceMotion
                            ? undefined
                            : { y: -4 }}
                        whileTap={reduceMotion
                            ? undefined
                            : { scale: 0.9 }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25
                        }}
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        title="Back to top"
                        className="fixed bottom-5 right-5
                                   sm:bottom-8 sm:right-8
                                   z-40
                                   w-11 h-11
                                   sm:w-12 sm:h-12
                                   rounded-xl
                                   bg-indigo-600
                                   hover:bg-indigo-700
                                   text-white
                                   border border-indigo-400/30
                                   shadow-lg shadow-indigo-500/20
                                   flex items-center
                                   justify-center
                                   transition-colors"
                    >

                        <ArrowUp size={22} />

                    </motion.button>

                )}

            </AnimatePresence>

        </>
    );
}