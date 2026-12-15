
import { useState } from 'react';
import ResumeModal from '../components/ResumeModal';
import { motion, useReducedMotion } from 'motion/react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import {
    ArrowUpRight,
    ArrowDown,
    MapPin,
    FileText,
} from 'lucide-react';

export default function Hero() {

    const [isResumeOpen, setIsResumeOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="home"
            className="relative min-h-dvh flex items-center
                       overflow-hidden pt-28 pb-16
                       sm:pt-32 lg:pt-36"
        >

            {/* Decorative Background */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
            >

                <div className="absolute -top-40 -right-40
                                w-80 h-80 sm:w-125 sm:h-125
                                bg-indigo-600/10 rounded-full
                                blur-[120px]" />

                <div className="absolute bottom-0 -left-40
                                w-80 h-80
                                bg-purple-600/10 rounded-full
                                blur-[120px]" />

            </div>

            {/* Main Content */}
            <div className="relative w-full max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12">

                <motion.div
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 30
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.8 }}
                >

                    {/* Availability */}
                    <div className="inline-flex items-center gap-2
                                    rounded-full px-4 py-2
                                    border border-emerald-500/20
                                    bg-emerald-500/5 mb-8">

                        <span className="w-2 h-2 rounded-full
                                         bg-emerald-600
                                         dark:bg-emerald-400
                                         animate-pulse" />

                        <span className="text-xs sm:text-sm
                                         text-emerald-700
                                         dark:text-emerald-400">
                            Available for opportunities
                        </span>

                    </div>

                    {/* Greeting */}
                    <p className="text-accent font-medium
                                  text-base sm:text-lg mb-4">
                        Hello, I'm
                    </p>

                    {/* Name */}
                    <h1 className="text-4xl sm:text-6xl
                                   md:text-7xl lg:text-8xl
                                   xl:text-9xl
                                   text-primary
                                   font-bold tracking-tight
                                   leading-tight mb-5">

                        Amirul Iman
                        <span className="text-accent">.</span>

                    </h1>

                    {/* Professional Title */}
                    <h2 className="text-xl sm:text-2xl
                                   md:text-3xl lg:text-4xl
                                   text-secondary mb-6">

                        Computer Science (Artificial Intelligence) Graduate

                    </h2>

                    {/* Description */}
                    <p className="max-w-2xl text-secondary
                                  text-sm sm:text-base lg:text-lg
                                  leading-relaxed mb-8">

                        Passionate about artificial intelligence,
                        software development and data analytics.
                        I enjoy building intelligent systems and
                        transforming ideas into meaningful,
                        practical digital solutions.

                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2
                                    text-muted text-sm mb-8">

                        <MapPin size={16} />

                        <span>Seri Kembangan, Selangor</span>

                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row
                                    flex-wrap items-stretch sm:items-center
                                    gap-3 sm:gap-4 mb-8">

                        {/* Explore Projects Button */}
                        <motion.a
                            href="#projects"
                            whileHover={reduceMotion ? undefined : { y: -3 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                            className="inline-flex items-center justify-center
                                       gap-2 px-6 py-3.5 rounded-xl
                                       bg-indigo-600 text-white
                                       hover:bg-indigo-700
                                       font-medium text-sm sm:text-base
                                       transition-colors duration-300
                                       w-full sm:w-auto"
                        >
                            Explore my work
                            <ArrowUpRight size={18} />
                        </motion.a>

                        {/* Get in Touch Button */}
                        <motion.a
                            href="#contact"
                            whileHover={reduceMotion ? undefined : { y: -3 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                            className="inline-flex items-center justify-center
                                       gap-2 px-6 py-3.5 rounded-xl
                                       border border-line
                                       text-primary hover:bg-surface-hover
                                       font-medium text-sm sm:text-base
                                       transition-colors duration-300
                                       w-full sm:w-auto"
                        >
                            Get in touch
                        </motion.a>

                        {/* View Resume Button */}
                        <motion.button
                            type="button"
                            onClick={() => setIsResumeOpen(true)}
                            whileHover={reduceMotion ? undefined : { y: -3 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                            className="inline-flex items-center justify-center
                                       gap-2 px-6 py-3.5 rounded-xl
                                       border border-accent/40
                                       bg-accent-soft text-accent
                                       hover:border-accent hover:bg-accent/10
                                       font-medium text-sm sm:text-base
                                       transition-colors duration-300
                                       w-full sm:w-auto"
                        >
                            <FileText size={19} />
                            View Resume
                        </motion.button>

                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">

                        {/* GitHub */}
                        <a
                            href="https://github.com/amirulimn"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="p-3 rounded-xl
                                       border border-line
                                       text-secondary
                                       hover:text-primary
                                       hover:border-accent/40
                                       hover:bg-surface-hover
                                       hover:-translate-y-1
                                       transition-all duration-300"
                        >
                            <FaGithub size={22} />
                        </a>

                        {/* LinkedIn */}
                        <a
                            href="https://www.linkedin.com/in/amirulimn/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="p-3 rounded-xl
                                       border border-line
                                       text-secondary
                                       hover:text-[#0A66C2]
                                       dark:hover:text-[#70B5F9]
                                       hover:border-[#0A66C2]/50
                                       hover:bg-[#0A66C2]/10
                                       hover:-translate-y-1
                                       transition-all duration-300"
                        >
                            <FaLinkedin size={22} />
                        </a>

                    </div>

                </motion.div>

                {/* Achievement Highlights */}
                <motion.div
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 20
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.7,
                        delay: reduceMotion ? 0 : 0.3
                    }}
                    className="grid grid-cols-2 sm:grid-cols-3
                               gap-6 mt-12 pt-8
                               border-t border-line
                               max-w-3xl"
                >

                    <div>
                        <h3 className="text-2xl sm:text-3xl
                                       font-bold text-primary">
                            Bachelor's Degree
                        </h3>

                        <p className="text-xs sm:text-sm text-muted mt-2">
                            Highest Education
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl sm:text-3xl
                                       font-bold text-primary">
                            First Class
                        </h3>

                        <p className="text-xs sm:text-sm text-muted mt-2">
                            Honours Degree
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl sm:text-3xl
                                       font-bold text-primary">
                            Gold Medal
                        </h3>

                        <p className="text-xs sm:text-sm text-muted mt-2">
                            Vice-Chancellor's Award
                        </p>
                    </div>

                </motion.div>

                {/* Scroll Indicator */}
                <a
                    href="#about"
                    className="hidden lg:inline-flex items-center
                               gap-2 text-sm text-muted
                               hover:text-primary mt-12 transition"
                >
                    <ArrowDown size={16} className="animate-bounce" />
                    Scroll to explore
                </a>

            </div>

            <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
            />

        </section>
    );
}
